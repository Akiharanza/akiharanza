import { unstable_cache } from "next/cache";

export type CompletedGame = { id: number; name: string; achievements: number; finished: number };
export type Steam = { status: "ready"; games: CompletedGame[] } | { status: "not-set-up" | "private" | "unavailable" };

const API = "https://api.steampowered.com";
const AT_ONCE = 8; // how many games to ask about at the same time, to be polite to Steam

class PrivateProfile extends Error {}

type Owned = { appid: number; name: string; playtime_forever: number; has_community_visible_stats?: boolean };
type Achievement = { achieved: number; unlocktime: number };

// Errors never include the address, because it contains the key.
async function ask(path: string, params: Record<string, string>) {
  const query = new URLSearchParams({ key: process.env.STEAM_API_KEY!, ...params });
  const response = await fetch(`${API}${path}?${query}`, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (response.status === 403) throw new PrivateProfile();
  // Steam answers 400 for a game that has no achievements at all.
  if (response.status === 400) return null;
  if (!response.ok) throw new Error(`Steam answered ${response.status}`);
  return response.json();
}

async function findCompleted(steamid: string): Promise<CompletedGame[]> {
  const owned = await ask("/IPlayerService/GetOwnedGames/v1/", { steamid, include_appinfo: "1", include_played_free_games: "1" });
  const games: Owned[] | undefined = owned?.response?.games;
  if (!games) throw new PrivateProfile(); // Steam sends an empty answer when game details are hidden

  // A game never played, or without achievements, can't be complete.
  const candidates = games.filter((g) => g.playtime_forever > 0 && g.has_community_visible_stats);
  const completed: CompletedGame[] = [];

  for (let start = 0; start < candidates.length; start += AT_ONCE) {
    await Promise.all(
      candidates.slice(start, start + AT_ONCE).map(async (game) => {
        const stats = await ask("/ISteamUserStats/GetPlayerAchievements/v1/", { steamid, appid: String(game.appid) });
        const list: Achievement[] = stats?.playerstats?.achievements ?? [];
        if (list.length > 0 && list.every((a) => a.achieved === 1)) {
          completed.push({ id: game.appid, name: game.name, achievements: list.length, finished: Math.max(...list.map((a) => a.unlocktime)) });
        }
      }),
    );
  }

  return completed.sort((a, b) => b.finished - a.finished || a.name.localeCompare(b.name));
}

// Asking Steam about every game is slow, so the answer is kept for a day. Failures aren't kept.
const completedToday = unstable_cache(findCompleted, ["steam-completed"], { revalidate: 60 * 60 * 24 });

export async function steam(): Promise<Steam> {
  const id = process.env.STEAM_ID;
  if (!process.env.STEAM_API_KEY || !id) return { status: "not-set-up" };
  try {
    return { status: "ready", games: await completedToday(id) };
  } catch (error) {
    if (error instanceof PrivateProfile) return { status: "private" };
    console.error("Steam:", error instanceof Error ? error.message : error);
    return { status: "unavailable" };
  }
}

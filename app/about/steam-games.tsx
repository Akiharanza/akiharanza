import { steam } from "@/lib/steam";

const month = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

const PROBLEMS = {
  "not-set-up": "Coming soon.",
  private: "Steam is keeping the game list private at the moment.",
  unavailable: "Couldn't reach Steam just now. Try again later.",
};

export async function SteamGames() {
  const result = await steam();
  if (result.status !== "ready") return <p className="mt-3 text-muted">{PROBLEMS[result.status]}</p>;
  if (result.games.length === 0) return <p className="mt-3 text-muted">No games fully completed yet.</p>;

  return (
    <>
      <p className="mt-2 text-muted">
        {result.games.length} {result.games.length === 1 ? "game" : "games"} with every achievement unlocked.
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {result.games.map((game) => (
          <li key={game.id} className="overflow-hidden rounded-lg border border-rule">
            <a href={`https://store.steampowered.com/app/${game.id}/`} className="group block">
              {/* A background, so a game without artwork just shows a plain block. */}
              <span aria-hidden="true" className="block aspect-[460/215] bg-shade bg-cover bg-center" style={{ backgroundImage: `url(https://cdn.cloudflare.steamstatic.com/steam/apps/${game.id}/header.jpg)` }} />
              <span className="block p-3">
                <span className="block leading-tight font-bold group-hover:underline">{game.name}</span>
                <span className="mt-1 block text-xs text-muted">
                  🏆 {game.achievements} of {game.achievements}
                  {game.finished > 0 && ` · ${month.format(new Date(game.finished * 1000))}`}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

# Setting up the website

The code for the home website lives in this repository. `README.md` is left alone because GitHub shows it on your profile.

## Database (Neon)

1. In Neon, create a **new project** (keeps your writing separate from Purely Entertainment).
2. Open its SQL Editor and run `db/schema.sql`.
3. Copy the connection string.

## Hosting (Vercel)

1. vercel.com/new → import `Akiharanza/akiharanza`.
2. Add the environment variable `DATABASE_URL` with that connection string, then deploy.

This repository is public, so never commit the connection string or a `.env` file.

## Writing an article

Go to `/write` on your site and sign in. There you can write, preview, publish, edit and delete. An unfinished new article is kept in your browser until you publish it.

Text is Markdown: `## Heading`, `**bold**`, `[link text](https://example.com)`, `- list item`. Plain text works too.

## Turning on the write page

1. Run `db/schema.sql` in the Neon SQL Editor (again, if you ran an earlier version).
2. In Vercel, add `WRITE_PASSWORD`: at least 12 characters, one you don't use elsewhere.
3. Redeploy.

## Projects and About pages

Projects are listed in `lib/site.ts`, with their pictures in `app/projects/emblem.tsx`.

### LinkedIn

The About page uses LinkedIn's own profile badge, so it updates when your profile does. It needs your public profile to be visible (LinkedIn → your profile → **Public profile & URL**). Ad blockers can hide it; the plain link underneath always works.

### Steam (games with every achievement)

1. Sign in at https://steamcommunity.com/dev/apikey and create a key. For the domain name, use your site's address. Steam only gives keys to accounts that have spent a small amount on the store.
2. Find your SteamID64 (17 digits): Steam → **Account details**, shown near the top.
3. Steam → your profile → **Edit Profile → Privacy Settings**: set **Game details** to Public.
4. In Vercel add `STEAM_API_KEY` and `STEAM_ID`, then redeploy. Never commit the key.

The list is worked out once a day.

### Strava

Type your totals into `lib/strava.ts`. Strava's API terms only allow your data to be shown back to you, not to visitors, and new developer access needs a paid subscription, so the site doesn't connect to it. Keep to totals: no maps, places or times.

## Running it on your machine

Put `DATABASE_URL=...` and `WRITE_PASSWORD=...` in `.env.local`, then `npm install` and `npm run dev`.

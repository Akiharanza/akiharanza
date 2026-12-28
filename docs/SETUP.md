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

## Changing the header

Projects and links are listed in `lib/site.ts`.

## Running it on your machine

Put `DATABASE_URL=...` and `WRITE_PASSWORD=...` in `.env.local`, then `npm install` and `npm run dev`.

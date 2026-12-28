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

In Neon, open **Tables → articles → Add record**. Paste into `content`, set `published_on` (or leave it for today) and save.

Or in the SQL Editor. The `$$` marks mean apostrophes need no special treatment:

```sql
insert into articles (published_on, content) values ('2027-01-02', $$## My heading

The first paragraph. It's fine to use apostrophes.$$);
```

Text is Markdown: `## Heading`, `**bold**`, `[link text](https://example.com)`, `- list item`. Plain text works too.

## Changing the header

Projects and links are listed in `lib/site.ts`.

## Running it on your machine

Put `DATABASE_URL=...` in `.env.local`, then `npm install` and `npm run dev`.

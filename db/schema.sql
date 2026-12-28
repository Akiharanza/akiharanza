-- Run in the Neon SQL Editor. Safe to run again, and it upgrades an existing database.
create table if not exists articles (
  id           bigserial primary key,
  content      text not null,                 -- Markdown or plain text
  published_on date not null default current_date
);
alter table articles add column if not exists title text;
create index if not exists articles_newest_idx on articles (published_on desc, id desc);

-- Wrong passwords on the write page, used to lock out guessing.
create table if not exists login_attempts (
  id           bigserial primary key,
  key          text not null,
  attempted_at timestamptz not null default now()
);
create index if not exists login_attempts_key_idx on login_attempts (key, attempted_at);

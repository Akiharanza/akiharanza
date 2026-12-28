-- Run once in the Neon SQL Editor.
create table if not exists articles (
  id           bigserial primary key,
  content      text not null,                 -- Markdown or plain text
  published_on date not null default current_date
);
create index if not exists articles_newest_idx on articles (published_on desc, id desc);

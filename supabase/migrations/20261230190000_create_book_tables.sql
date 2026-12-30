create table if not exists public.books (
  id text primary key,
  title text not null,
  author text not null default '',
  language text not null default 'en',
  description text not null default '',
  category text not null default '',
  source_filename text not null,
  source_format text not null,
  rendering_strategy text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  size_bytes bigint not null default 0,
  folio_count integer not null check (folio_count >= 0)
);

create table if not exists public.book_folios (
  document_id text not null references public.books (id) on delete cascade,
  id text not null,
  folio_order integer not null check (folio_order >= 0),
  title text not null,
  kind text not null check (kind in ('cover', 'frontmatter', 'contents', 'divider', 'topic', 'backmatter')),
  part_number integer,
  topic_number integer,
  category text not null default '',
  safe_html text not null default '',
  primary key (document_id, id),
  unique (document_id, folio_order)
);

alter table public.books enable row level security;
alter table public.book_folios enable row level security;

revoke all on public.books from anon, authenticated;
revoke all on public.book_folios from anon, authenticated;
grant select on public.books to anon, authenticated;
grant select on public.book_folios to anon, authenticated;

drop policy if exists "Public can read books" on public.books;
create policy "Public can read books"
  on public.books for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read folios" on public.book_folios;
create policy "Public can read folios"
  on public.book_folios for select
  to anon, authenticated
  using (true);

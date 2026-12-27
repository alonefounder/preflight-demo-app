create table public.profiles (id uuid primary key, email text, role text);
create table public.posts (id uuid primary key, body text not null);
alter table public.posts enable row level security;
-- anyone can do anything
create policy "open write" on public.posts for all to anon using (true) with check (true);
create policy "read own" on public.profiles for select to authenticated using (auth.uid() = id);
grant insert on public.posts to anon;

alter table public.admin_profiles enable row level security;
alter table public.posts enable row level security;
alter table public.post_translations enable row level security;
alter table public.categories enable row level security;
alter table public.category_translations enable row level security;
alter table public.tags enable row level security;
alter table public.tag_translations enable row level security;
alter table public.post_tags enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
  );
$$;

drop policy if exists "admins can read admin profiles" on public.admin_profiles;
create policy "admins can read admin profiles"
on public.admin_profiles for select
to authenticated
using (public.is_admin());

drop policy if exists "public can read published posts" on public.posts;
create policy "public can read published posts"
on public.posts for select
to anon, authenticated
using (status = 'published' or public.is_admin());

drop policy if exists "admins can write posts" on public.posts;
create policy "admins can write posts"
on public.posts for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public can read translations for published posts" on public.post_translations;
create policy "public can read translations for published posts"
on public.post_translations for select
to anon, authenticated
using (
  public.is_admin()
  or exists (
    select 1 from public.posts
    where posts.id = post_translations.post_id
    and posts.status = 'published'
  )
);

drop policy if exists "admins can write post translations" on public.post_translations;
create policy "admins can write post translations"
on public.post_translations for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public can read categories" on public.categories;
create policy "public can read categories"
on public.categories for select
to anon, authenticated
using (true);

drop policy if exists "admins can write categories" on public.categories;
create policy "admins can write categories"
on public.categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public can read category translations" on public.category_translations;
create policy "public can read category translations"
on public.category_translations for select
to anon, authenticated
using (true);

drop policy if exists "admins can write category translations" on public.category_translations;
create policy "admins can write category translations"
on public.category_translations for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public can read tags" on public.tags;
create policy "public can read tags"
on public.tags for select
to anon, authenticated
using (true);

drop policy if exists "admins can write tags" on public.tags;
create policy "admins can write tags"
on public.tags for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public can read tag translations" on public.tag_translations;
create policy "public can read tag translations"
on public.tag_translations for select
to anon, authenticated
using (true);

drop policy if exists "admins can write tag translations" on public.tag_translations;
create policy "admins can write tag translations"
on public.tag_translations for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "public can read tags for published posts" on public.post_tags;
create policy "public can read tags for published posts"
on public.post_tags for select
to anon, authenticated
using (
  public.is_admin()
  or exists (
    select 1 from public.posts
    where posts.id = post_tags.post_id
    and posts.status = 'published'
  )
);

drop policy if exists "admins can write post tags" on public.post_tags;
create policy "admins can write post tags"
on public.post_tags for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

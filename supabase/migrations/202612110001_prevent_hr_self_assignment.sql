drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated
  using ((select public.is_hr()) and id <> (select auth.uid()))
  with check ((select public.is_hr()) and id <> (select auth.uid()));

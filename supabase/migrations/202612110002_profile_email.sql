begin;

alter table public.profiles add column email text;

update public.profiles p set email = u.email
from auth.users u where u.id = p.id;

create or replace function public.create_staff_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  proposed_name text := left(btrim(coalesce(new.raw_user_meta_data->>'display_name', '')), 80);
begin
  insert into public.profiles(id, display_name, email)
  values (new.id, case when char_length(proposed_name) >= 2 then proposed_name else 'Staff member' end, new.email);
  return new;
end;
$$;

create function public.sync_staff_profile_email() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set email = new.email where id = new.id;
  return new;
end;
$$;

revoke all on function public.sync_staff_profile_email() from public, anon, authenticated;
create trigger staffdesk_auth_email after update of email on auth.users
for each row when (old.email is distinct from new.email)
execute function public.sync_staff_profile_email();

commit;

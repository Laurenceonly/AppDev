begin;

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 70)
);

create unique index departments_name_unique on public.departments (lower(btrim(name)));

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 80),
  job_title text check (char_length(btrim(job_title)) between 2 and 80),
  department_id uuid references public.departments(id) on delete restrict,
  role text not null default 'employee' check (role in ('employee', 'hr')),
  created_at timestamptz not null default now()
);

create table public.leave_requests (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  leave_type text not null check (leave_type in ('Vacation', 'Sick', 'Personal', 'Other')),
  start_date date not null,
  end_date date not null check (end_date >= start_date),
  reason text not null check (char_length(btrim(reason)) between 3 and 1000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  check (reviewed_by is distinct from employee_id),
  check ((status = 'pending') = (reviewed_at is null))
);

create index profiles_department_idx on public.profiles(department_id);
create index leave_employee_created_idx on public.leave_requests(employee_id, created_at desc);
create index leave_status_created_idx on public.leave_requests(status, created_at desc);

create function public.create_staff_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  proposed_name text := left(btrim(coalesce(new.raw_user_meta_data->>'display_name', '')), 80);
begin
  insert into public.profiles(id, display_name)
  values (new.id, case when char_length(proposed_name) >= 2 then proposed_name else 'Staff member' end);
  return new;
end;
$$;

create trigger staffdesk_auth_profile after insert on auth.users
for each row execute function public.create_staff_profile();

create function public.is_hr() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'hr');
$$;

create function public.rename_my_profile(new_name text) returns void
language sql security definer set search_path = '' as $$
  update public.profiles set display_name = btrim(new_name) where id = (select auth.uid());
$$;

create function public.review_leave(request_id uuid, decision text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_hr() or decision is null or decision not in ('approved', 'declined') then
    raise exception 'Review is unavailable.' using errcode = '42501';
  end if;

  update public.leave_requests
  set status = decision, reviewed_by = auth.uid(), reviewed_at = now()
  where id = request_id and status = 'pending' and employee_id <> auth.uid();

  if not found then
    raise exception 'This request cannot be reviewed. It may have changed.' using errcode = 'P0001';
  end if;
end;
$$;

alter table public.departments enable row level security;
alter table public.profiles enable row level security;
alter table public.leave_requests enable row level security;

revoke all on public.departments, public.profiles, public.leave_requests from public, anon, authenticated;
grant select on public.departments, public.profiles, public.leave_requests to authenticated;
grant insert(name), update(name), delete on public.departments to authenticated;
grant update(job_title, department_id) on public.profiles to authenticated;
grant insert(leave_type, start_date, end_date, reason), update(leave_type, start_date, end_date, reason), delete
  on public.leave_requests to authenticated;

revoke all on function public.create_staff_profile(), public.is_hr(), public.rename_my_profile(text), public.review_leave(uuid, text)
  from public, anon, authenticated;
grant execute on function public.is_hr(), public.rename_my_profile(text), public.review_leave(uuid, text) to authenticated;

create policy departments_read on public.departments for select to authenticated using (true);
create policy departments_create on public.departments for insert to authenticated with check ((select public.is_hr()));
create policy departments_update on public.departments for update to authenticated using ((select public.is_hr())) with check ((select public.is_hr()));
create policy departments_delete on public.departments for delete to authenticated using ((select public.is_hr()));

create policy profiles_read on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_hr()));
create policy profiles_update on public.profiles for update to authenticated
  using ((select public.is_hr())) with check ((select public.is_hr()));

create policy leave_read on public.leave_requests for select to authenticated
  using (employee_id = (select auth.uid()) or (select public.is_hr()));
create policy leave_create on public.leave_requests for insert to authenticated
  with check (employee_id = (select auth.uid()) and status = 'pending');
create policy leave_update on public.leave_requests for update to authenticated
  using (employee_id = (select auth.uid()) and status = 'pending')
  with check (employee_id = (select auth.uid()) and status = 'pending');
create policy leave_delete on public.leave_requests for delete to authenticated
  using (employee_id = (select auth.uid()) and status = 'pending');

insert into public.departments(name) values ('Administration'), ('Human Resources'), ('Operations');

commit;

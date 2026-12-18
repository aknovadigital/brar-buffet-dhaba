-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  phone       text not null check (char_length(phone) between 7 and 20),
  outlet      text not null check (outlet in ('Sector 61', 'Sector 60', 'Either')),
  occasion    text not null check (char_length(occasion) <= 60),
  guests      int  check (guests between 1 and 500),
  visit_date  date,
  message     text check (char_length(message) <= 500),
  status      text not null default 'new' check (status in ('new', 'called', 'booked', 'closed'))
);

alter table public.enquiries enable row level security;

-- Visitors (anon key) can only add new enquiries. They can never read, edit or delete.
drop policy if exists "Visitors can submit enquiries" on public.enquiries;
create policy "Visitors can submit enquiries"
  on public.enquiries for insert
  to anon
  with check (status = 'new');

-- You read and manage enquiries in the Supabase dashboard (Table Editor),
-- which uses the service role and is not affected by these policies.

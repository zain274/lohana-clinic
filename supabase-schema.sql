-- Run this in Supabase SQL Editor → New Query

create table if not exists appointments (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  service text not null,
  date date not null,
  time text not null,
  message text,
  created_at timestamptz default now()
);

-- Optional: enable Row Level Security
alter table appointments enable row level security;

-- Allow public inserts (for booking form)
create policy "Allow public inserts" on appointments
  for insert with check (true);

-- Allow reading own appointments (optional, for admin panel later)
create policy "Allow all reads for now" on appointments
  for select using (true);

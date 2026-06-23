-- Staybook Database Schema
-- Run this in your Supabase SQL editor to set up the database

-- Properties table
create table if not exists properties (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  slug text unique not null,
  location text default '',
  checkin_time text default '15:00',
  checkout_time text default '11:00',
  host_name text default '',
  host_phone text default '',
  view_count integer default 0,
  created_at timestamptz default now()
);

-- Sections table
create table if not exists sections (
  id uuid default gen_random_uuid() primary key,
  property_id uuid references properties(id) on delete cascade not null,
  title text not null,
  content text default '',
  icon text default 'wifi',
  color text default 'teal',
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- Row Level Security
alter table properties enable row level security;
alter table sections enable row level security;

-- Properties: owners can CRUD their own
create policy "Users manage own properties"
  on properties for all
  using (auth.uid() = user_id);

-- Properties: anyone can read (for guest view)
create policy "Anyone can view properties"
  on properties for select
  using (true);

-- Sections: owners can CRUD via property ownership
create policy "Users manage own sections"
  on sections for all
  using (
    exists (
      select 1 from properties
      where properties.id = sections.property_id
      and properties.user_id = auth.uid()
    )
  );

-- Sections: anyone can read (for guest view)
create policy "Anyone can view sections"
  on sections for select
  using (true);

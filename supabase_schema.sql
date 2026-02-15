
-- Enable UUID extension if not enabled
create extension if not exists "uuid-ossp";

-- Create whitelist table for authorized users
create table if not exists whitelist (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create feedback table
create table if not exists feedback (
  id uuid default uuid_generate_v4() primary key,
  message text not null,
  sentiment text,
  suggestion text,
  sender_email text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies (Optional but recommended)
alter table whitelist enable row level security;
alter table feedback enable row level security;

-- Policy: Only service role can manage whitelist (or specific admin users)
-- For now we assume service role API access bypassing RLS for reading in Next.js

-- Insert your email here to test access
-- insert into whitelist (email) values ('your-email@gmail.com');

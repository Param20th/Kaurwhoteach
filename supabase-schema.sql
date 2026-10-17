-- Supabase SQL Schema for Kaurwhoteach Inquiries Table
-- Run this in your Supabase SQL Editor if you are connecting your own Supabase project:

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  student_name text not null,
  parent_name text not null,
  parent_email text not null,
  parent_whatsapp text not null,
  student_class text not null,
  curriculum text not null,
  preferred_schedule text not null,
  preferred_time_slot text not null,
  time_zone text not null,
  learning_requirements text,
  additional_message text,
  consent_given boolean not null default true,
  status text not null default 'pending'
);

-- Enable Row Level Security (RLS)
alter table public.inquiries enable row level security;

-- Allow public anonymous insert for enquiry submissions
create policy "Allow public submission of inquiries"
on public.inquiries
for insert
with check (true);

-- Allow authenticated users (e.g. teacher/admin) to view inquiries
create policy "Allow authenticated read of inquiries"
on public.inquiries
for select
using (auth.role() = 'authenticated');

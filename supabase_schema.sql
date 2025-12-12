-- Users table is managed by Supabase Auth; this schema adds profiles and app tables.

-- Profiles table (linked to auth.uid)
create table if not exists profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  bio text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Interests
create table if not exists interests (
  id bigserial primary key,
  name text unique not null
);

-- Projects
create table if not exists projects (
  id bigserial primary key,
  title text not null,
  description text not null,
  owner uuid references auth.users on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Project tags (many-to-many)
create table if not exists project_tags (
  project_id bigint references projects(id) on delete cascade,
  interest_id bigint references interests(id) on delete cascade,
  primary key (project_id, interest_id)
);

-- User interests (many-to-many)
create table if not exists user_interests (
  user_id uuid references auth.users on delete cascade,
  interest_id bigint references interests(id) on delete cascade,
  primary key (user_id, interest_id)
);

-- Discussions
create table if not exists discussions (
  id bigserial primary key,
  project_id bigint references projects(id) on delete cascade,
  user_id uuid references auth.users on delete cascade,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

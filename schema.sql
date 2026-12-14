-- YouTube Simulator Database Schema for Neon PostgreSQL

create extension if not exists "uuid-ossp";

create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  username text unique not null,
  password_hash text not null,
  email text unique,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  last_login timestamp with time zone
);

create table if not exists game_saves (
  user_id uuid primary key references users(id) on delete cascade,
  channel_name text not null default 'My Channel',
  channel_handle text not null default '@mychannel',
  channel_description text not null default '',
  channel_keywords text not null default '',
  avatar_data text not null default '',
  banner_data text not null default '',
  subscribers bigint not null default 0,
  total_views bigint not null default 0,
  game_data text not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

create index if not exists users_username_idx on users(username);
create index if not exists users_email_idx on users(email);
create index if not exists game_saves_updated_at_idx on game_saves(updated_at);

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_game_saves_updated_at on game_saves;
create trigger update_game_saves_updated_at
  before update on game_saves
  for each row
  execute function update_updated_at_column();

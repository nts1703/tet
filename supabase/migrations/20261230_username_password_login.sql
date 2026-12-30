-- Keep the phone number as the permanent account contact and lookup value.
-- Passwords are stored by Supabase Auth, never in public.users.
alter table public.users add column if not exists username text;
alter table public.users add column if not exists auth_user_id uuid;

create unique index if not exists users_username_lower_unique
  on public.users (lower(username)) where username is not null;

create unique index if not exists users_auth_user_id_unique
  on public.users (auth_user_id) where auth_user_id is not null;

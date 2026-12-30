create table public.chats (
  id bigint not null,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null,
  scenario text not null,
  messages jsonb not null default '[]',
  primary key (user_id, id)
);

alter table public.chats enable row level security;

create policy "Users manage their own chats" on public.chats
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.chats to authenticated;

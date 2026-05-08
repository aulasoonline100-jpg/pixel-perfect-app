
-- PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  bio text default '',
  avatar_url text,
  cover_url text,
  followers_count int not null default 0,
  following_count int not null default 0,
  posts_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "profiles readable by all" on public.profiles for select using (true);
create policy "user inserts own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "user updates own profile" on public.profiles for update using (auth.uid() = id);

-- FOLLOWS
create table public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);
alter table public.follows enable row level security;
create policy "follows readable" on public.follows for select using (true);
create policy "user follows" on public.follows for insert with check (auth.uid() = follower_id);
create policy "user unfollows" on public.follows for delete using (auth.uid() = follower_id);

-- POSTS
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  caption text default '',
  media_url text not null,
  media_type text not null default 'image' check (media_type in ('image','video')),
  likes_count int not null default 0,
  comments_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.posts enable row level security;
create policy "posts readable" on public.posts for select using (true);
create policy "user creates post" on public.posts for insert with check (auth.uid() = user_id);
create policy "user updates own post" on public.posts for update using (auth.uid() = user_id);
create policy "user deletes own post" on public.posts for delete using (auth.uid() = user_id);

-- LIKES
create table public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.post_likes enable row level security;
create policy "likes readable" on public.post_likes for select using (true);
create policy "user likes" on public.post_likes for insert with check (auth.uid() = user_id);
create policy "user unlikes" on public.post_likes for delete using (auth.uid() = user_id);

-- COMMENTS
create table public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);
alter table public.post_comments enable row level security;
create policy "comments readable" on public.post_comments for select using (true);
create policy "user comments" on public.post_comments for insert with check (auth.uid() = user_id);
create policy "user deletes own comment" on public.post_comments for delete using (auth.uid() = user_id);

-- SAVES
create table public.post_saves (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.post_saves enable row level security;
create policy "saves own readable" on public.post_saves for select using (auth.uid() = user_id);
create policy "user saves" on public.post_saves for insert with check (auth.uid() = user_id);
create policy "user unsaves" on public.post_saves for delete using (auth.uid() = user_id);

-- STORIES
create table public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  media_url text not null,
  media_type text not null default 'image' check (media_type in ('image','video')),
  caption text default '',
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '24 hours')
);
alter table public.stories enable row level security;
create policy "stories readable" on public.stories for select using (expires_at > now());
create policy "user creates story" on public.stories for insert with check (auth.uid() = user_id);
create policy "user deletes own story" on public.stories for delete using (auth.uid() = user_id);

create table public.story_views (
  story_id uuid not null references public.stories(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  primary key (story_id, user_id)
);
alter table public.story_views enable row level security;
create policy "story views readable by owner or viewer" on public.story_views for select using (
  auth.uid() = user_id or auth.uid() in (select user_id from public.stories where id = story_id)
);
create policy "user views story" on public.story_views for insert with check (auth.uid() = user_id);

-- CONVERSATIONS / MESSAGES
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);
alter table public.conversations enable row level security;

create table public.conversation_participants (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  primary key (conversation_id, user_id)
);
alter table public.conversation_participants enable row level security;

create or replace function public.is_conversation_participant(_conv uuid, _user uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.conversation_participants where conversation_id = _conv and user_id = _user)
$$;

create policy "conv readable by participants" on public.conversations for select
  using (public.is_conversation_participant(id, auth.uid()));
create policy "user creates conv" on public.conversations for insert with check (true);

create policy "participants readable by participants" on public.conversation_participants for select
  using (public.is_conversation_participant(conversation_id, auth.uid()));
create policy "user adds participant" on public.conversation_participants for insert with check (true);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;
create policy "messages readable by participants" on public.messages for select
  using (public.is_conversation_participant(conversation_id, auth.uid()));
create policy "user sends message" on public.messages for insert
  with check (auth.uid() = sender_id and public.is_conversation_participant(conversation_id, auth.uid()));

-- NOTIFICATIONS
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete cascade,
  type text not null check (type in ('like','comment','follow','message')),
  post_id uuid references public.posts(id) on delete cascade,
  content text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.notifications enable row level security;
create policy "user reads own notifs" on public.notifications for select using (auth.uid() = user_id);
create policy "user updates own notifs" on public.notifications for update using (auth.uid() = user_id);
create policy "system creates notifs" on public.notifications for insert with check (true);

-- TRIGGERS for counters
create or replace function public.update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger profiles_updated before update on public.profiles for each row execute function public.update_updated_at();
create trigger posts_updated before update on public.posts for each row execute function public.update_updated_at();

create or replace function public.handle_follow_change()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update public.profiles set followers_count = followers_count + 1 where id = new.following_id;
    update public.profiles set following_count = following_count + 1 where id = new.follower_id;
    insert into public.notifications(user_id, actor_id, type) values (new.following_id, new.follower_id, 'follow');
  elsif tg_op = 'DELETE' then
    update public.profiles set followers_count = greatest(followers_count - 1, 0) where id = old.following_id;
    update public.profiles set following_count = greatest(following_count - 1, 0) where id = old.follower_id;
  end if;
  return null;
end $$;
create trigger follows_change after insert or delete on public.follows for each row execute function public.handle_follow_change();

create or replace function public.handle_like_change()
returns trigger language plpgsql security definer set search_path = public as $$
declare _owner uuid;
begin
  if tg_op = 'INSERT' then
    update public.posts set likes_count = likes_count + 1 where id = new.post_id returning user_id into _owner;
    if _owner is not null and _owner <> new.user_id then
      insert into public.notifications(user_id, actor_id, type, post_id) values (_owner, new.user_id, 'like', new.post_id);
    end if;
  elsif tg_op = 'DELETE' then
    update public.posts set likes_count = greatest(likes_count - 1, 0) where id = old.post_id;
  end if;
  return null;
end $$;
create trigger likes_change after insert or delete on public.post_likes for each row execute function public.handle_like_change();

create or replace function public.handle_comment_change()
returns trigger language plpgsql security definer set search_path = public as $$
declare _owner uuid;
begin
  if tg_op = 'INSERT' then
    update public.posts set comments_count = comments_count + 1 where id = new.post_id returning user_id into _owner;
    if _owner is not null and _owner <> new.user_id then
      insert into public.notifications(user_id, actor_id, type, post_id, content) values (_owner, new.user_id, 'comment', new.post_id, new.content);
    end if;
  elsif tg_op = 'DELETE' then
    update public.posts set comments_count = greatest(comments_count - 1, 0) where id = old.post_id;
  end if;
  return null;
end $$;
create trigger comments_change after insert or delete on public.post_comments for each row execute function public.handle_comment_change();

create or replace function public.handle_post_change()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update public.profiles set posts_count = posts_count + 1 where id = new.user_id;
  elsif tg_op = 'DELETE' then
    update public.profiles set posts_count = greatest(posts_count - 1, 0) where id = old.user_id;
  end if;
  return null;
end $$;
create trigger posts_change after insert or delete on public.posts for each row execute function public.handle_post_change();

create or replace function public.handle_message_insert()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.conversations set last_message_at = now() where id = new.conversation_id;
  insert into public.notifications(user_id, actor_id, type, content)
  select user_id, new.sender_id, 'message', new.content
  from public.conversation_participants
  where conversation_id = new.conversation_id and user_id <> new.sender_id;
  return null;
end $$;
create trigger messages_inserted after insert on public.messages for each row execute function public.handle_message_insert();

-- AUTO-CREATE PROFILE on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare _username text;
begin
  _username := coalesce(new.raw_user_meta_data->>'username',
                        split_part(new.email, '@', 1) || '_' || substr(new.id::text, 1, 6));
  insert into public.profiles(id, username, display_name)
  values (new.id, _username, coalesce(new.raw_user_meta_data->>'display_name', _username))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- STORAGE bucket
insert into storage.buckets (id, name, public) values ('media','media', true) on conflict do nothing;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "user uploads to own folder" on storage.objects for insert
  with check (bucket_id = 'media' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "user updates own files" on storage.objects for update
  using (bucket_id = 'media' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "user deletes own files" on storage.objects for delete
  using (bucket_id = 'media' and auth.uid()::text = (storage.foldername(name))[1]);

-- REALTIME
alter publication supabase_realtime add table public.posts;
alter publication supabase_realtime add table public.post_likes;
alter publication supabase_realtime add table public.post_comments;
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.notifications;
alter publication supabase_realtime add table public.stories;

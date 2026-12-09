create table if not exists kitchen.media (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 fingerprint text unique not null,
 content bytea not null check(octet_length(content)<=4194304),
 created_at timestamptz not null default now()
);
create index if not exists kitchen_media_created on kitchen.media(created_at desc,id);

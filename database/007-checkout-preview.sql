alter table kitchen.orders add column if not exists checkout_method text not null default 'inquiry'
  check (checkout_method in ('inquiry', 'demo'));

create table if not exists kitchen.demo_payments (
  order_id uuid primary key references kitchen.orders(id) on delete cascade,
  receipt uuid not null unique default gen_random_uuid(),
  amount_cents bigint not null check (amount_cents > 0),
  created_at timestamptz not null default now()
);

create table if not exists kitchen.email_previews (
  id bigint generated always as identity primary key,
  order_id uuid not null references kitchen.orders(id) on delete cascade,
  recipient text not null,
  subject text not null,
  body text not null,
  created_at timestamptz not null default now()
);
create index if not exists email_previews_by_order on kitchen.email_previews(order_id, id desc);

-- The sample unit price is only used for demo checkout, never for accounting.
create or replace view kitchen.demo_checkout as
select o.id, p.receipt, p.amount_cents as paid,
  o.checkout_method='demo' and o.quote_cents is null and items.unpriced as sample,
  case when o.status <> 'Cancelled' then greatest(0, coalesce(o.quote_cents,
    case when o.checkout_method='demo' then items.total end) - money.received) end as due
from kitchen.orders o
left join kitchen.demo_payments p on p.order_id=o.id
cross join lateral (
  select sum(coalesce((l->>'price_cents')::bigint,10000) * (l->>'qty')::int) as total,
    bool_or(l->>'price_cents' is null) as unpriced from jsonb_array_elements(o.lines) l
) items
cross join lateral (
  select coalesce(sum(case when direction='Income' then amount_cents when is_refund then -amount_cents else 0 end),0) as received
  from kitchen.ledger where order_id=o.id and deleted_at is null
) money
where o.deleted_at is null;

create table if not exists kitchen.ingredients (
 id integer generated always as identity primary key, name text not null, unit text not null,
 reorder_level numeric(14,3) not null check(reorder_level>=0), target numeric(14,3) not null check(target>=reorder_level),
 version integer not null default 1, deleted_at timestamptz
);
create unique index if not exists ingredient_names on kitchen.ingredients(lower(name)) where deleted_at is null;
create table if not exists kitchen.recipe (
 menu_id integer references kitchen.menu(id), ingredient_id integer references kitchen.ingredients(id),
 qty numeric(14,3) not null check(qty>0), primary key(menu_id,ingredient_id)
);
create table if not exists kitchen.stock_moves (
 id bigint generated always as identity primary key, ingredient_id integer not null references kitchen.ingredients(id),
 kind text not null check(kind in ('Count','Delivery','Service')), qty numeric(16,3) not null,
 note text not null default '', actor text not null, at timestamptz not null default now(),
 order_id uuid references kitchen.orders(id), version integer not null default 1, deleted_at timestamptz,
 check(kind='Service' or qty>=0)
);
create index if not exists stock_by_ingredient on kitchen.stock_moves(ingredient_id,id desc) where deleted_at is null;
create table if not exists kitchen.ledger (
 id integer generated always as identity primary key, direction text not null check(direction in ('Income','Expense')),
 posted date not null, category text not null, description text not null, amount_cents bigint not null check(amount_cents>0),
 order_id uuid references kitchen.orders(id), actor text not null, version integer not null default 1, deleted_at timestamptz
);
create index if not exists ledger_posted on kitchen.ledger(posted desc) where deleted_at is null;
create or replace view kitchen.stock_balance as
with last_count as (
 select ingredient_id,max(id) as id from kitchen.stock_moves where kind='Count' and deleted_at is null group by ingredient_id
), balance as (
 select m.ingredient_id,sum(m.qty) as qty from kitchen.stock_moves m left join last_count c using(ingredient_id)
 where m.deleted_at is null and m.id>=coalesce(c.id,0) group by m.ingredient_id
), reserved as (
 select (r->>'id')::integer as ingredient_id,sum((r->>'qty')::numeric*(l->>'qty')::int) as qty
 from kitchen.orders o cross join lateral jsonb_array_elements(o.lines) l
 cross join lateral jsonb_array_elements(l->'recipe') r
 where o.deleted_at is null and o.status in ('Confirmed','Preparing') group by (r->>'id')::integer
)
select i.*, coalesce(b.qty,0) as on_hand, coalesce(r.qty,0) as reserved,
 coalesce(b.qty,0)-coalesce(r.qty,0) as available,
 case when coalesce(b.qty,0)-coalesce(r.qty,0)<=i.reorder_level then greatest(0,i.target-coalesce(b.qty,0)+coalesce(r.qty,0)) else 0 end as restock
from kitchen.ingredients i left join balance b on b.ingredient_id=i.id left join reserved r on r.ingredient_id=i.id;

alter table kitchen.ledger add column if not exists is_refund boolean not null default false;
create index if not exists ledger_order on kitchen.ledger(order_id) where deleted_at is null and order_id is not null;
alter table kitchen.ledger add column if not exists submission_id uuid unique;
alter table kitchen.stock_moves add column if not exists submission_id uuid unique;

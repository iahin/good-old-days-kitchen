alter table kitchen.orders add column if not exists tracking_token uuid not null default gen_random_uuid();
create unique index if not exists order_tracking_token on kitchen.orders(tracking_token);
alter table kitchen.order_events add column if not exists status_after text check(status_after in ('Inquiry','Confirmed','Preparing','Completed','Cancelled'));
update kitchen.order_events set status_after=substring(detail from '(Inquiry|Confirmed|Preparing|Completed|Cancelled)$')
where status_after is null and (detail ~ '^Created · (Inquiry|Confirmed|Preparing|Completed|Cancelled)$'
or detail ~ '^(Inquiry|Confirmed|Preparing|Completed|Cancelled) → (Inquiry|Confirmed|Preparing|Completed|Cancelled)$');

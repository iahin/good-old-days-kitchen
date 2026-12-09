-- Run as the schema owner after creating a LOGIN role named kitchen_app.
-- Set the login password in your database admin tool or with psql's \password.
grant usage on schema kitchen to kitchen_app;
grant select on kitchen.staff,kitchen.order_events,kitchen.stock_balance to kitchen_app;
grant select,insert,update on kitchen.orders,kitchen.menu,kitchen.ingredients,kitchen.stock_moves,kitchen.ledger to kitchen_app;
grant select,insert,update,delete on kitchen.rate_limits,kitchen.sessions,kitchen.recipe to kitchen_app;
grant insert on kitchen.order_events to kitchen_app;
grant usage,select on all sequences in schema kitchen to kitchen_app;
grant select,insert,update(fingerprint) on kitchen.media to kitchen_app;
grant select,insert on kitchen.demo_payments,kitchen.email_previews to kitchen_app;
grant select on kitchen.demo_checkout to kitchen_app;

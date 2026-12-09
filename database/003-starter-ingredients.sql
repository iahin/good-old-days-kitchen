-- Start with ingredients named in the six published dishes. Physical stock,
-- reorder targets and recipe quantities are entered by the kitchen.
create table if not exists kitchen.setup_steps (name text primary key);
do $$
begin
  insert into kitchen.setup_steps values ('starter-ingredients-v1') on conflict do nothing;
  if found then
    insert into kitchen.ingredients(name,unit,reorder_level,target)
    values ('Shrimp','kg',0,0),('Ham','kg',0,0),('Quail eggs','pcs',0,0),
      ('Mixed vegetables','kg',0,0),('Lumpia wrappers','pcs',0,0),('Ox tongue','kg',0,0),
      ('Chicken','kg',0,0),('Calamansi','kg',0,0),('Milkfish','kg',0,0),('Salted eggs','pcs',0,0),
      ('Pancit noodles','kg',0,0) on conflict do nothing;
  end if;
end $$;

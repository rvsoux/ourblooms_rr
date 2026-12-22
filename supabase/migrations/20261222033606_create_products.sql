-- Create products table
create table public.products (
    id bigint generated always as identity primary key,
    name text not null,
    description text,
    price numeric(10,2) not null check (price >= 0),
    image_url text,
    category text,
    stock integer not null default 0,
    created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.products enable row level security;

-- Allow everyone to view products
create policy "Anyone can view products"
on public.products
for select
to anon, authenticated
using (true);
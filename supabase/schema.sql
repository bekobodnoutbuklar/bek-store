-- STYLE SHOP — Supabase sxemasi
-- Supabase dashboard -> SQL Editor -> shu fayl mazmunini yapishtirib "Run" bosing.

create extension if not exists pgcrypto;

-- ============ MAHSULOTLAR ============
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('men','women','kids')),
  price numeric not null check (price >= 0),
  old_price numeric,
  image text not null,
  description text default '',
  sizes text[] default '{}',
  colors jsonb default '[]'::jsonb,   -- [{"name":"Qora","hex":"#111111"}]
  badge text check (badge in ('Yangi','Mashhur','Chegirma')),
  rating numeric default 5,
  sales int default 0,
  stock int default 0 check (stock >= 0),
  created_at timestamptz default now()
);

-- ============ BUYURTMALAR ============
create table if not exists public.orders (
  id text primary key,                 -- masalan: SS-XXXX
  customer_name text not null,
  phone text not null,
  address text not null,
  comment text,
  items jsonb not null default '[]'::jsonb,  -- savatcha tarkibi
  total numeric not null,
  delivery_fee numeric default 0,
  status text not null default 'pending'
    check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  created_at timestamptz default now()
);

-- ============ RLS (xavfsizlik) ============
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- Mahsulotlar: hamma ko'ra oladi (vitrina), faqat admin (authenticated) o'zgartiradi
drop policy if exists "products public read" on public.products;
create policy "products public read" on public.products
  for select using (true);

drop policy if exists "products admin write" on public.products;
create policy "products admin write" on public.products
  for all to authenticated using (true) with check (true);

-- Buyurtmalar: anonim faqat INSERT qila oladi, o'qish/yangilash faqat admin
drop policy if exists "orders anon insert" on public.orders;
create policy "orders anon insert" on public.orders
  for insert to anon with check (true);

drop policy if exists "orders admin all" on public.orders;
create policy "orders admin all" on public.orders
  for all to authenticated using (true) with check (true);

-- ============ DEMO MAHSULOTLAR (ixtiyoriy seed) ============
insert into public.products (name, category, price, old_price, image, description, sizes, colors, badge, rating, sales, stock)
values
  ('Klassik oq futbolka — Erkaklar','men',149000,199000,
   'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop',
   '100% paxta, yumshoq va havo o‘tkazadigan mato.',
   array['XS','S','M','L','XL','XXL'],
   '[{"name":"Oq","hex":"#ffffff"},{"name":"Qora","hex":"#111111"}]'::jsonb,
   'Mashhur',4.8,1240,48),
  ('Yozgi yengil ko‘ylak — Ayollar','women',349000,449000,
   'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop',
   'Yengil, nafis siluet, yoz uchun ideal.',
   array['XS','S','M','L'],
   '[{"name":"Oq","hex":"#ffffff"},{"name":"Bej","hex":"#d6c7ae"}]'::jsonb,
   'Chegirma',4.9,1520,22),
  ('Bolalar futbolkalar to‘plami','kids',139000,179000,
   'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=900&auto=format&fit=crop',
   'Yumshoq paxta, 3 dona to‘plam.',
   array['3-4','5-6','7-8','9-10','11-12'],
   '[{"name":"Oq","hex":"#ffffff"},{"name":"Ko‘k","hex":"#2563eb"}]'::jsonb,
   'Mashhur',4.9,2100,120)
on conflict do nothing;

-- ============ RASM SAQLASH (Storage bucket, ixtiyoriy) ============
-- insert into storage.buckets (id, name, public) values ('product-images','product-images',true)
--   on conflict (id) do nothing;
-- Storage'da rasm yuklash uchun policy:
-- create policy "public read images" on storage.objects for select using (bucket_id='product-images');
-- create policy "auth upload images" on storage.objects for insert to authenticated with check (bucket_id='product-images');

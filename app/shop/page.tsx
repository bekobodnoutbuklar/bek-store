'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { getProducts } from '@/lib/data';
import type { Product, Category } from '@/lib/types';
import { CATEGORY_LABELS } from '@/lib/types';
import ProductCard from '@/components/ProductCard';

type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'new';

function ShopInner() {
  const params = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(params.get('search') || '');
  const [category, setCategory] = useState<string>(params.get('category') || 'all');
  const [sort, setSort] = useState<SortKey>((params.get('sort') as SortKey) || 'popular');
  const [size, setSize] = useState('all');
  const [color, setColor] = useState('all');
  const [maxPrice, setMaxPrice] = useState(1000000);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    getProducts().then((p) => { setProducts(p); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const allSizes = useMemo(() => [...new Set(products.flatMap((p) => p.sizes))].sort(), [products]);
  const allColors = useMemo(() => [...new Set(products.flatMap((p) => p.colors.map((c) => c.name)))].sort(), [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      (category === 'all' || p.category === category) &&
      (size === 'all' || p.sizes.includes(size)) &&
      (color === 'all' || p.colors.some((c) => c.name === color)) &&
      p.price <= maxPrice &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'new') list = [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    else list = [...list].sort((a, b) => b.sales - a.sales);
    return list;
  }, [products, category, size, color, maxPrice, search, sort]);

  const cats: { key: string; label: string }[] = [
    { key: 'all', label: 'Barchasi' },
    { key: 'men', label: CATEGORY_LABELS.men },
    { key: 'women', label: CATEGORY_LABELS.women },
    { key: 'kids', label: CATEGORY_LABELS.kids },
  ];

  const filterPanel = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-bold">O‘lcham</p>
        <div className="flex flex-wrap gap-1.5">
          {['all', ...allSizes].map((s) => (
            <button key={s} onClick={() => setSize(s)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${size === s ? 'bg-black text-white border-black' : 'border-neutral-300 hover:border-black'}`}>
              {s === 'all' ? 'Barchasi' : s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-bold">Rang</p>
        <div className="flex flex-wrap gap-1.5">
          {['all', ...allColors].map((c) => (
            <button key={c} onClick={() => setColor(c)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${color === c ? 'bg-black text-white border-black' : 'border-neutral-300 hover:border-black'}`}>
              {c === 'all' ? 'Barchasi' : c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-bold">Maks. narx: {(maxPrice / 1000).toLocaleString()} 000 so‘m</p>
        <input type="range" min={100000} max={1000000} step={25000} value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
        <div className="flex justify-between text-xs text-neutral-400"><span>100k</span><span>1 mln</span></div>
      </div>
      <button onClick={() => { setSize('all'); setColor('all'); setMaxPrice(1000000); setSearch(''); setCategory('all'); }}
        className="w-full rounded-full border py-2 text-sm font-semibold hover:bg-neutral-100">Filtrlarni tozalash</button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-black">Do‘kon</h1>
      <p className="mt-1 text-sm text-neutral-500">{filtered.length} ta mahsulot topildi</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-neutral-300 px-4 py-2.5 min-w-[200px]">
          <Search size={17} className="text-neutral-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Mahsulot nomi bo‘yicha qidirish..."
            className="w-full bg-transparent text-sm outline-none" />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}
          className="rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-medium outline-none bg-white">
          <option value="popular">Mashhurlik bo‘yicha</option>
          <option value="price-asc">Narx: arzon → qimmat</option>
          <option value="price-desc">Narx: qimmat → arzon</option>
          <option value="new">Eng yangilari</option>
        </select>
        <button onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold">
          <SlidersHorizontal size={16} /> Filtrlar
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c.key} onClick={() => setCategory(c.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category === c.key ? 'bg-black text-white' : 'bg-neutral-100 hover:bg-neutral-200'}`}>
            {c.label}
          </button>
        ))}
      </div>
      {showFilters && <div className="mt-4 rounded-2xl border p-4 lg:hidden">{filterPanel}</div>}

      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-neutral-200 p-5">{filterPanel}</div>
        </aside>
        <div>
          {loading ? <p className="text-neutral-400">Yuklanmoqda...</p> : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed py-16 text-center">
              <p className="font-bold">Hech narsa topilmadi</p>
              <p className="mt-1 text-sm text-neutral-500">Filtrlarni o‘zgartirib ko‘ring.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return <Suspense fallback={<p className="p-10 text-neutral-400">Yuklanmoqda...</p>}><ShopInner /></Suspense>;
}

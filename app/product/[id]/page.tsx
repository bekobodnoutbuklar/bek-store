'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Star, ShoppingBag, Truck, RotateCcw, ShieldCheck, Minus, Plus, ArrowLeft } from 'lucide-react';
import { getProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { formatPrice, CATEGORY_LABELS } from '@/lib/types';
import { useCart } from '@/lib/store';
import ProductCard from '@/components/ProductCard';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [all, setAll] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    getProducts().then((list) => {
      setAll(list);
      const p = list.find((x) => x.id === id) || null;
      setProduct(p);
      if (p) { setSize(p.sizes[0] || ''); setColor(p.colors[0]?.name || ''); }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-10 text-neutral-400">Yuklanmoqda...</p>;
  if (!product) return (
    <div className="p-16 text-center">
      <p className="text-xl font-bold">Mahsulot topilmadi</p>
      <Link href="/shop" className="mt-4 inline-block underline">Do‘konga qaytish</Link>
    </div>
  );

  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = (buyNow = false) => {
    if (!size) return setError('O‘lchamni tanlang');
    if (!color) return setError('Rangni tanlang');
    if (product.stock <= 0) return setError('Mahsulot tugagan');
    setError('');
    add({ productId: product.id, name: product.name, image: product.image, price: product.price, size, color, qty });
    if (buyNow) router.push('/checkout');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <button onClick={() => router.back()} className="flex items-center gap-1 text-sm font-medium text-neutral-500 hover:text-black">
        <ArrowLeft size={16} /> Orqaga
      </button>
      <div className="mt-5 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-100">
          <Image src={product.image} alt={product.name} fill priority className="object-cover" />
          {discount > 0 && <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-sm font-bold text-white">-{discount}%</span>}
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">{CATEGORY_LABELS[product.category]}</p>
          <h1 className="mt-2 text-3xl font-black leading-tight">{product.name}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-500">
            <Star size={16} className="fill-yellow-400 text-yellow-400" /> {product.rating.toFixed(1)} reyting
            <span>•</span> {product.sales} ta sotilgan
            <span>•</span> {product.stock > 0 ? `${product.stock} ta omborda` : 'Tugagan'}
          </p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-black">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="text-lg text-neutral-400 line-through">{formatPrice(product.oldPrice)}</span>}
          </div>
          <p className="mt-5 leading-relaxed text-neutral-600">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-bold">O‘lcham: <span className="font-normal text-neutral-500">{size}</span></p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`min-w-11 rounded-full border px-3 py-2 text-sm font-semibold ${size === s ? 'bg-black text-white border-black' : 'border-neutral-300 hover:border-black'}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-sm font-bold">Rang: <span className="font-normal text-neutral-500">{color}</span></p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button key={c.name} onClick={() => setColor(c.name)} title={c.name}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${color === c.name ? 'border-black bg-neutral-100' : 'border-neutral-300'}`}>
                  <span className="h-4 w-4 rounded-full border border-neutral-300" style={{ background: c.hex }} />{c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-neutral-300">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3" aria-label="Kamaytirish"><Minus size={16} /></button>
              <span className="min-w-8 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock || 99, qty + 1))} className="p-3" aria-label="Ko‘paytirish"><Plus size={16} /></button>
            </div>
            <p className="text-sm text-neutral-500">Jami: <b className="text-black">{formatPrice(product.price * qty)}</b></p>
          </div>

          {error && <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button onClick={() => handleAdd(false)} disabled={product.stock <= 0}
              className="flex items-center justify-center gap-2 rounded-full border-2 border-black py-3.5 font-bold hover:bg-neutral-100 disabled:opacity-40">
              <ShoppingBag size={18} /> Savatchaga qo‘shish
            </button>
            <button onClick={() => handleAdd(true)} disabled={product.stock <= 0}
              className="rounded-full bg-black py-3.5 font-bold text-white hover:bg-neutral-800 disabled:opacity-40">
              Hozir sotib olish
            </button>
          </div>

          <div className="mt-7 grid gap-3 text-sm text-neutral-600">
            <p className="flex items-center gap-2"><Truck size={17} /> 1–3 kun ichida yetkazib beramiz. 500k+ buyurtmaga bepul.</p>
            <p className="flex items-center gap-2"><RotateCcw size={17} /> 7 kun ichida o‘lchamni almashtirish mumkin.</p>
            <p className="flex items-center gap-2"><ShieldCheck size={17} /> Xavfsiz to‘lov — naqd yoki karta.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-black">O‘xshash mahsulotlar</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}

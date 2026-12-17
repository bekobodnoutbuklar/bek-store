'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { getProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/lib/store';

const categories = [
  { key: 'men', title: 'Erkaklar', desc: 'Futbolka, jinsi, kurtka va boshqalar', img: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=900&auto=format&fit=crop' },
  { key: 'women', title: 'Ayollar', desc: 'Ko‘ylak, bluzka, palto va boshqalar', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=900&auto=format&fit=crop' },
  { key: 'kids', title: 'Bolalar', desc: 'Qulay va xavfsiz bolalar kiyimlari', img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=900&auto=format&fit=crop' },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useCart();

  useEffect(() => {
    getProducts().then((p) => { setProducts(p); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const fresh = [...products].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 4);
  const popular = [...products].sort((a, b) => b.sales - a.sales).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="bg-[#f3f1ec]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
              <Sparkles size={13} /> YANGI KOLLEKSIYA 2026
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
              Kiyimda<br />uslubingizni<br />toping.
            </h1>
            <p className="mt-4 max-w-md text-neutral-600">
              Erkaklar, ayollar va bolalar uchun premium kiyimlar. 500 000 so‘mdan ortiq buyurtmaga bepul yetkazib berish.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop" className="flex items-center gap-2 rounded-full bg-black px-6 py-3.5 font-semibold text-white hover:bg-neutral-800 transition">
                Xarid qilish <ArrowRight size={18} />
              </Link>
              <Link href="/shop?category=women" className="rounded-full border border-black px-6 py-3.5 font-semibold hover:bg-black hover:text-white transition">
                Ayollar kolleksiyasi
              </Link>
            </div>
            <div className="mt-10 flex gap-8 text-center">
              <div><p className="text-xl font-black">12+</p><p className="text-xs text-neutral-500">Mahsulot</p></div>
              <div><p className="text-xl font-black">10k+</p><p className="text-xs text-neutral-500">Mijozlar</p></div>
              <div><p className="text-xl font-black">4.9★</p><p className="text-xs text-neutral-500">Reyting</p></div>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[4/5]">
            <Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
              alt="STYLE SHOP kolleksiyasi" fill priority className="object-cover" />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-10 sm:px-6 lg:grid-cols-4">
        {[
          { icon: Truck, title: 'Tez yetkazib berish', desc: '1–3 kun ichida butun O‘zbekistonga' },
          { icon: RotateCcw, title: 'Oson qaytarish', desc: '7 kun ichida almashtirish mumkin' },
          { icon: ShieldCheck, title: 'Xavfsiz to‘lov', desc: 'Naqd yoki karta orqali' },
          { icon: Sparkles, title: 'Premium sifat', desc: 'Tekshirilgan materiallar' },
        ].map((b) => (
          <div key={b.title} className="rounded-2xl border border-neutral-200 p-5 text-center">
            <b.icon className="mx-auto" size={26} />
            <p className="mt-2 font-bold text-sm sm:text-base">{b.title}</p>
            <p className="mt-1 text-xs sm:text-sm text-neutral-500">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-neutral-400 uppercase">Kategoriyalar</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black">Kim uchun qidiryapsiz?</h2>
          </div>
          <Link href="/shop" className="hidden sm:flex items-center gap-1 text-sm font-semibold hover:underline">Barchasi <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {categories.map((cat) => (
            <Link key={cat.key} href={`/shop?category=${cat.key}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={cat.img} alt={cat.title} fill sizes="(max-width:640px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="text-2xl font-black">{cat.title}</h3>
                <p className="text-sm text-white/80">{cat.desc}</p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-black">
                  Ko‘rish <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEW */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl sm:text-3xl font-black">Yangi mahsulotlar</h2>
          <Link href="/shop?sort=new" className="flex items-center gap-1 text-sm font-semibold hover:underline">Yana <ArrowRight size={16} /></Link>
        </div>
        {loading ? <p className="mt-8 text-neutral-400">Yuklanmoqda...</p> : (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {fresh.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* PROMO BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-black text-white">
          <Image src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1400&auto=format&fit=crop"
            alt="Chegirma" fill className="object-cover opacity-50" />
          <div className="relative p-8 sm:p-12">
            <p className="text-sm font-bold tracking-widest">MAXSUS TAKLIF</p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black">30% gacha chegirma</h2>
            <p className="mt-2 max-w-md text-white/80">Tanlangan mahsulotlarga. Shoshiling — taklif cheklangan!</p>
            <Link href="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-black hover:bg-neutral-200">
              Chegirmalarni ko‘rish <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl sm:text-3xl font-black">Mashhur mahsulotlar</h2>
          <Link href="/shop?sort=popular" className="flex items-center gap-1 text-sm font-semibold hover:underline">Yana <ArrowRight size={16} /></Link>
        </div>
        {loading ? <p className="mt-8 text-neutral-400">Yuklanmoqda...</p> : (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {popular.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <div className="rounded-3xl bg-neutral-100 p-8 text-center sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-black">Yangi chegirmalardan birinchi bo‘lib xabar oling</h2>
          <p className="mt-2 text-neutral-500">Emailingizni yozing — spam yubormaymiz.</p>
          {subscribed ? (
            <p className="mt-6 font-semibold">✓ Rahmat! Obuna bo‘ldingiz.</p>
          ) : (
            <form className="mx-auto mt-6 flex max-w-md gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.includes('@')) return showToast('To‘g‘ri email kiriting');
                setSubscribed(true); showToast('Obuna tasdiqlandi');
              }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="email@misol.uz" className="w-full rounded-full border border-neutral-300 bg-white px-4 py-3 text-sm outline-none" />
              <button className="flex shrink-0 items-center gap-1.5 rounded-full bg-black px-5 py-3 text-sm font-bold text-white">
                <Send size={15} /> Yuborish
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

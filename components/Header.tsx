'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ShoppingBag, Menu, X, Search, Lock } from 'lucide-react';
import { useCart } from '@/lib/store';

const links = [
  { href: '/', label: 'Bosh sahifa' },
  { href: '/shop', label: 'Do‘kon' },
  { href: '/shop?category=men', label: 'Erkaklar' },
  { href: '/shop?category=women', label: 'Ayollar' },
  { href: '/shop?category=kids', label: 'Bolalar' },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="bg-black text-center text-[11px] tracking-widest text-white py-2 px-2 uppercase">
        500 000 so‘mdan ortiq buyurtmaga yetkazib berish bepul
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menyu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link href="/" className="text-xl sm:text-2xl font-black tracking-tight">
          STYLE<span className="text-neutral-400">SHOP</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} className="hover:text-neutral-500 transition">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <form action="/shop" className="hidden md:flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5">
            <Search size={16} className="text-neutral-400" />
            <input name="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Qidirish..." className="w-28 bg-transparent text-sm outline-none" />
          </form>
          <Link href="/admin/login" aria-label="Admin" className="p-2 hover:bg-neutral-100 rounded-full"><Lock size={19} /></Link>
          <Link href="/cart" aria-label="Savatcha" className="relative p-2 hover:bg-neutral-100 rounded-full">
            <ShoppingBag size={21} />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {open && (
        <nav className="border-t border-neutral-100 px-4 py-3 lg:hidden">
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}
              className="block py-2.5 text-base font-medium border-b border-neutral-100 last:border-0">{l.label}</Link>
          ))}
          <form action="/shop" className="mt-3 flex items-center gap-2 rounded-full border px-3 py-2">
            <Search size={16} /><input name="search" placeholder="Mahsulot qidirish..." className="w-full text-sm outline-none" />
          </form>
        </nav>
      )}
    </header>
  );
}

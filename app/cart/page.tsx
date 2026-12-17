'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart, cartKey } from '@/lib/store';
import { formatPrice, FREE_DELIVERY_FROM, DELIVERY_FEE } from '@/lib/types';

export default function CartPage() {
  const { items, setQty, remove, subtotal, clear } = useCart();
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const missing = FREE_DELIVERY_FROM - subtotal;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <ShoppingBag size={52} className="mx-auto text-neutral-300" />
        <h1 className="mt-4 text-2xl font-black">Savatchangiz bo‘sh</h1>
        <p className="mt-2 text-neutral-500">Do‘kondagi mahsulotlardan tanlang.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">Do‘konga o‘tish</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-black">Savatcha</h1>
      <p className="mt-1 text-sm text-neutral-500">{items.length} xil mahsulot</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {items.map((i) => {
            const k = cartKey(i);
            return (
              <div key={k} className="flex gap-4 rounded-2xl border border-neutral-200 p-3 sm:p-4">
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:h-28 sm:w-24">
                  <Image src={i.image} alt={i.name} fill sizes="100px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/product/${i.productId}`} className="line-clamp-2 font-semibold hover:underline">{i.name}</Link>
                    <button onClick={() => remove(k)} aria-label="O‘chirish" className="shrink-0 text-neutral-400 hover:text-red-600"><Trash2 size={18} /></button>
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">O‘lcham: {i.size} • Rang: {i.color}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-full border">
                      <button onClick={() => setQty(k, i.qty - 1)} className="p-2" aria-label="Kamaytirish"><Minus size={15} /></button>
                      <span className="min-w-7 text-center text-sm font-bold">{i.qty}</span>
                      <button onClick={() => setQty(k, i.qty + 1)} className="p-2" aria-label="Ko‘paytirish"><Plus size={15} /></button>
                    </div>
                    <div className="text-right">
                      <p className="font-black">{formatPrice(i.price * i.qty)}</p>
                      {i.qty > 1 && <p className="text-xs text-neutral-400">{formatPrice(i.price)} x {i.qty}</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <button onClick={clear} className="text-sm font-medium text-neutral-400 underline hover:text-red-600">Savatchani tozalash</button>
        </div>

        <aside className="h-fit rounded-2xl border border-neutral-200 p-6 lg:sticky lg:top-28">
          <h2 className="text-lg font-black">Buyurtma xulosasi</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-neutral-500">Mahsulotlar</span><b>{formatPrice(subtotal)}</b></div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Yetkazib berish</span>
              <b>{delivery === 0 ? 'Bepul' : formatPrice(delivery)}</b>
            </div>
            <div className="border-t pt-3 flex justify-between text-base"><span className="font-bold">Jami</span><span className="font-black">{formatPrice(subtotal + delivery)}</span></div>
          </div>
          {missing > 0 ? (
            <p className="mt-4 rounded-xl bg-neutral-100 px-3 py-2.5 text-xs leading-relaxed">
              Bepul yetkazib berishgacha yana <b>{formatPrice(missing)}</b> qoldi.
            </p>
          ) : (
            <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-xs font-medium text-green-700">✓ Yetkazib berish bepul!</p>
          )}
          <Link href="/checkout" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-black py-3.5 font-bold text-white hover:bg-neutral-800">
            Buyurtma berish <ArrowRight size={18} />
          </Link>
          <Link href="/shop" className="mt-2 block text-center text-sm font-medium underline py-2">Xaridni davom ettirish</Link>
        </aside>
      </div>
    </div>
  );
}

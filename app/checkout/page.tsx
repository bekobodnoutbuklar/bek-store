'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/store';
import { createOrder } from '@/lib/data';
import { formatPrice, FREE_DELIVERY_FROM, DELIVERY_FEE } from '@/lib/types';
import type { Order } from '@/lib/types';

const inputCls = 'w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black bg-white';

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', comment: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <CheckCircle2 size={64} className="mx-auto text-green-600" />
        <h1 className="mt-4 text-3xl font-black">Buyurtmangiz qabul qilindi!</h1>
        <p className="mt-2 text-neutral-500">
          Buyurtma raqami: <b className="text-black">{done}</b><br />
          Tez orada operatorimiz {form.phone} raqamiga qo‘ng‘iroq qiladi.
        </p>
        <Link href="/shop" className="mt-7 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">Xaridni davom ettirish</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <ShoppingBag size={52} className="mx-auto text-neutral-300" />
        <h1 className="mt-4 text-2xl font-black">Savatchangiz bo‘sh</h1>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">Do‘konga o‘tish</Link>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    if (form.name.trim().length < 2) return setError('Ismingizni kiriting');
    if (digits.length < 9) return setError('Telefon raqamni to‘g‘ri kiriting (masalan: +998 90 123 45 67)');
    if (form.address.trim().length < 5) return setError('Yetkazib berish manzilini to‘liq kiriting');
    setError(''); setLoading(true);
    const order: Order = {
      id: 'SS-' + Date.now().toString(36).toUpperCase(),
      customerName: form.name.trim(), phone: form.phone.trim(),
      address: form.address.trim(), comment: form.comment.trim() || undefined,
      items, total, deliveryFee: delivery, status: 'pending',
      createdAt: new Date().toISOString(),
    };
    try {
      await createOrder(order);
      setDone(order.id);
      clear();
    } catch {
      setError('Buyurtmani yuborishda xatolik. Qaytadan urinib ko‘ring yoki +998 90 123 45 67 ga qo‘ng‘iroq qiling.');
    } finally { setLoading(false); }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-black">Buyurtma berish</h1>
      <form onSubmit={submit} className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-bold">Ism *</label>
            <input className={inputCls} placeholder="Masalan: Jasur Karimov" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold">Telefon raqami *</label>
            <input className={inputCls} placeholder="+998 90 123 45 67" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold">Yetkazib berish manzili *</label>
            <input className={inputCls} placeholder="Shahar, ko‘cha, uy, xonadon" value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold">Izoh (ixtiyoriy)</label>
            <textarea className={inputCls} rows={3} placeholder="Qo‘shimcha ma’lumot..." value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })} />
          </div>
          <div className="rounded-2xl bg-neutral-100 p-4 text-sm text-neutral-600">
            To‘lov: yetkazib berilganda naqd yoki karta orqali to‘lashingiz mumkin.
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-neutral-200 p-6 lg:sticky lg:top-28">
          <h2 className="font-black">Buyurtma tarkibi</h2>
          <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
            {items.map((i) => (
              <div key={i.productId + i.size + i.color} className="flex justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="line-clamp-1 font-medium">{i.name}</p>
                  <p className="text-xs text-neutral-400">{i.size} • {i.color} • x{i.qty}</p>
                </div>
                <b className="shrink-0">{formatPrice(i.price * i.qty)}</b>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1.5 border-t pt-4 text-sm">
            <div className="flex justify-between"><span className="text-neutral-500">Mahsulotlar</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">Yetkazib berish</span><span>{delivery === 0 ? 'Bepul' : formatPrice(delivery)}</span></div>
            <div className="flex justify-between pt-1 text-base"><span className="font-bold">Jami to‘lov</span><span className="font-black">{formatPrice(total)}</span></div>
          </div>
          {error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700">{error}</p>}
          <button disabled={loading}
            className="mt-5 w-full rounded-full bg-black py-3.5 font-bold text-white hover:bg-neutral-800 disabled:opacity-50">
            {loading ? 'Yuborilmoqda...' : 'Buyurtmani tasdiqlash'}
          </button>
        </aside>
      </form>
    </div>
  );
}

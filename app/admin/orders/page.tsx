'use client';
import { useEffect, useState } from 'react';
import { Phone, MapPin } from 'lucide-react';
import AdminNav from '@/components/AdminNav';
import { getOrders, updateOrderStatus } from '@/lib/data';
import type { Order, OrderStatus } from '@/lib/types';
import { formatPrice } from '@/lib/types';
import { useCart } from '@/lib/store';

const STATUSES: { key: OrderStatus; label: string; cls: string }[] = [
  { key: 'pending', label: 'Yangi', cls: 'bg-yellow-100 text-yellow-800' },
  { key: 'confirmed', label: 'Tasdiqlangan', cls: 'bg-neutral-200 text-neutral-800' },
  { key: 'shipped', label: 'Yuborilgan', cls: 'bg-neutral-800 text-white' },
  { key: 'delivered', label: 'Yetkazildi', cls: 'bg-green-100 text-green-800' },
  { key: 'cancelled', label: 'Bekor qilingan', cls: 'bg-red-100 text-red-700' },
];

export default function AdminOrders() {
  const { showToast } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  const load = () => getOrders().then(setOrders).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const changeStatus = async (id: string, status: OrderStatus) => {
    await updateOrderStatus(id, status);
    showToast('Buyurtma holati yangilandi');
    await load();
  };

  const shown = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <AdminNav />
      <h2 className="text-xl font-black">Buyurtmalar ({orders.length})</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => setFilter('all')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${filter === 'all' ? 'bg-black text-white' : 'bg-neutral-100'}`}>Barchasi</button>
        {STATUSES.map((s) => (
          <button key={s.key} onClick={() => setFilter(s.key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${filter === s.key ? 'bg-black text-white' : s.cls}`}>
            {s.label} ({orders.filter((o) => o.status === s.key).length})
          </button>
        ))}
      </div>

      {loading ? <p className="mt-6 text-neutral-400">Yuklanmoqda...</p> : shown.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed p-10 text-center text-neutral-400">Bu bo‘limda buyurtmalar yo‘q.</p>
      ) : (
        <div className="mt-5 space-y-4">
          {shown.map((o) => {
            const st = STATUSES.find((s) => s.key === o.status)!;
            return (
              <article key={o.id} className="rounded-2xl border border-neutral-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-black">{o.id}
                      <span className="ml-2 text-sm font-normal text-neutral-400">{new Date(o.createdAt).toLocaleString('uz-UZ')}</span>
                    </p>
                    <p className="mt-1 font-semibold">{o.customerName}</p>
                    <p className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500">
                      <span className="flex items-center gap-1"><Phone size={14} /> {o.phone}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {o.address}</span>
                    </p>
                    {o.comment && <p className="mt-1 text-sm italic text-neutral-400">“{o.comment}”</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black">{formatPrice(o.total)}</p>
                    <span className={`mt-1 inline-block rounded-full px-2.5 py-1 text-xs font-bold ${st.cls}`}>{st.label}</span>
                  </div>
                </div>
                <ul className="mt-4 space-y-1 border-t pt-3 text-sm text-neutral-600">
                  {o.items.map((i) => (
                    <li key={i.productId + i.size + i.color} className="flex justify-between gap-3">
                      <span>{i.name} <span className="text-neutral-400">({i.size}, {i.color}) x {i.qty}</span></span>
                      <b className="text-black">{formatPrice(i.price * i.qty)}</b>
                    </li>
                  ))}
                  <li className="flex justify-between pt-1 text-neutral-400">
                    <span>Yetkazib berish</span><span>{o.deliveryFee === 0 ? 'Bepul' : formatPrice(o.deliveryFee)}</span>
                  </li>
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <label className="text-sm font-bold">Holatni o‘zgartirish:</label>
                  <select value={o.status} onChange={(e) => changeStatus(o.id, e.target.value as OrderStatus)}
                    className="rounded-full border border-neutral-300 px-3 py-2 text-sm font-medium outline-none bg-white">
                    {STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                  </select>
                  <a href={`tel:${o.phone.replace(/\s/g, '')}`}
                    className="rounded-full bg-black px-4 py-2 text-sm font-bold text-white hover:bg-neutral-800">Qo‘ng‘iroq qilish</a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

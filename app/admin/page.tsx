'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ClipboardList, Banknote, Clock } from 'lucide-react';
import AdminNav from '@/components/AdminNav';
import { getProducts, getOrders } from '@/lib/data';
import type { Order } from '@/lib/types';
import { formatPrice } from '@/lib/types';

const STATUS_LABEL: Record<string, string> = {
  pending: 'Yangi', confirmed: 'Tasdiqlangan', shipped: 'Yuborilgan',
  delivered: 'Yetkazildi', cancelled: 'Bekor qilingan',
};

export default function AdminDashboard() {
  const [productCount, setProductCount] = useState(0);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProducts(), getOrders()])
      .then(([p, o]) => { setProductCount(p.length); setOrders(o); })
      .finally(() => setLoading(false));
  }, []);

  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === 'pending').length;

  const cards = [
    { icon: Package, label: 'Mahsulotlar', value: productCount, href: '/admin/products' },
    { icon: ClipboardList, label: 'Buyurtmalar', value: orders.length, href: '/admin/orders' },
    { icon: Banknote, label: 'Jami daromad', value: formatPrice(revenue), href: '/admin/orders' },
    { icon: Clock, label: 'Kutilayotgan buyurtmalar', value: pending, href: '/admin/orders' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <AdminNav />
      {loading ? <p className="text-neutral-400">Yuklanmoqda...</p> : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {cards.map((c) => (
              <Link key={c.label} href={c.href}
                className="rounded-2xl border border-neutral-200 p-5 transition hover:shadow-soft">
                <c.icon size={24} />
                <p className="mt-3 text-xl sm:text-2xl font-black">{c.value}</p>
                <p className="text-sm text-neutral-500">{c.label}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-neutral-200">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="font-black">So‘nggi buyurtmalar</h2>
              <Link href="/admin/orders" className="text-sm font-semibold underline">Barchasi</Link>
            </div>
            {orders.length === 0 ? (
              <p className="p-5 text-sm text-neutral-500">Hozircha buyurtmalar yo‘q. Birinchi buyurtma kelganda shu yerda chiqadi.</p>
            ) : orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-2 border-b last:border-0 px-5 py-3 text-sm">
                <div>
                  <b>{o.id}</b> — {o.customerName}
                  <span className="ml-2 text-neutral-400">{new Date(o.createdAt).toLocaleString('uz-UZ')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold">{formatPrice(o.total)}</span>
                  <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold">{STATUS_LABEL[o.status]}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

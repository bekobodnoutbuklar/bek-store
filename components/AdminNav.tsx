'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, ClipboardList, LogOut, Home } from 'lucide-react';

const items = [
  { href: '/admin', label: 'Boshqaruv paneli', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Mahsulotlar', icon: Package },
  { href: '/admin/orders', label: 'Buyurtmalar', icon: ClipboardList },
];

export default function AdminNav() {
  const path = usePathname();
  const router = useRouter();
  const logout = () => {
    document.cookie = 'ss_admin=; path=/; max-age=0';
    localStorage.removeItem('ss_admin');
    router.push('/admin/login');
  };
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black">Admin panel</h1>
        <div className="flex gap-2">
          <Link href="/" className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium hover:bg-neutral-100">
            <Home size={16} /> Saytga qaytish
          </Link>
          <button onClick={logout} className="flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-800">
            <LogOut size={16} /> Chiqish
          </button>
        </div>
      </div>
      <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {items.map((i) => {
          const active = i.href === '/admin' ? path === '/admin' : path.startsWith(i.href);
          return (
            <Link key={i.href} href={i.href}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${active ? 'bg-black text-white' : 'bg-neutral-100 hover:bg-neutral-200'}`}>
              <i.icon size={16} /> {i.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

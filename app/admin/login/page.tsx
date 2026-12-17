'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Loader2 } from 'lucide-react';

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    // Demo rejim: parol .env dagi NEXT_PUBLIC_ADMIN_PASSWORD (default admin123).
    // Supabase ulangan bo'lsa ham shu parol ishlaydi; production uchun READMEga qarang.
    const expected = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
    await new Promise((r) => setTimeout(r, 400));
    if (password === expected) {
      document.cookie = 'ss_admin=1; path=/; max-age=86400';
      localStorage.setItem('ss_admin', '1');
      router.push('/admin');
    } else {
      setError('Parol noto‘g‘ri. Qaytadan urinib ko‘ring.');
    }
    setLoading(false);
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-16">
      <form onSubmit={submit} className="w-full rounded-3xl border border-neutral-200 p-8 shadow-soft">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
          <Lock size={24} />
        </div>
        <h1 className="mt-4 text-center text-2xl font-black">Admin panel</h1>
        <p className="mt-1 text-center text-sm text-neutral-500">Davom etish uchun parolni kiriting</p>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder="Parol" autoFocus
          className="mt-6 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black" />
        {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700">{error}</p>}
        <button disabled={loading || !password}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-black py-3.5 font-bold text-white hover:bg-neutral-800 disabled:opacity-50">
          {loading ? <Loader2 size={18} className="animate-spin" /> : 'Kirish'}
        </button>
        <p className="mt-4 rounded-xl bg-neutral-100 px-3 py-2.5 text-center text-xs text-neutral-500">
          Demo parol: <b className="text-black">admin123</b><br />
          (Productionda .env orqali o‘zgartiring — READMEga qarang)
        </p>
      </form>
    </div>
  );
}

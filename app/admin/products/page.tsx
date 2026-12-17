'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Plus, Pencil, Trash2, X, Upload } from 'lucide-react';
import AdminNav from '@/components/AdminNav';
import { getProducts, saveProduct, deleteProduct } from '@/lib/data';
import type { Product, Category } from '@/lib/types';
import { formatPrice, CATEGORY_LABELS } from '@/lib/types';
import { useCart } from '@/lib/store';

const inputCls = 'w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-black bg-white';
const emptyForm = {
  name: '', category: 'men' as Category, price: '', oldPrice: '', image: '',
  description: '', sizes: 'S, M, L, XL', colors: 'Qora: #111111, Oq: #ffffff',
  badge: '', stock: '20',
};

export default function AdminProducts() {
  const { showToast } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => getProducts().then(setProducts).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setError(''); setShowForm(true); };
  const openEdit = (p: Product) => {
    setEditing(p); setError('');
    setForm({
      name: p.name, category: p.category, price: String(p.price),
      oldPrice: p.oldPrice ? String(p.oldPrice) : '', image: p.image,
      description: p.description, sizes: p.sizes.join(', '),
      colors: p.colors.map((c) => `${c.name}: ${c.hex}`).join(', '),
      badge: p.badge || '', stock: String(p.stock),
    });
    setShowForm(true);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) return setError('Rasm 1.5 MB dan kichik bo‘lishi kerak');
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (form.name.trim().length < 3) return setError('Mahsulot nomini kiriting');
    const price = Number(form.price);
    if (!price || price <= 0) return setError('Narxni to‘g‘ri kiriting');
    if (!form.image) return setError('Rasm URL kiriting yoki fayl yuklang');
    setSaving(true); setError('');
    const colors = form.colors.split(',').map((s) => s.trim()).filter(Boolean).map((s) => {
      const [name, hex] = s.split(':').map((x) => x.trim());
      return { name: name || 'Rang', hex: hex?.startsWith('#') ? hex : '#111111' };
    });
    const product: Product = {
      id: editing?.id || (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : 'p-' + Date.now()),
      name: form.name.trim(), category: form.category, price,
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      image: form.image, description: form.description.trim(),
      sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      colors: colors.length ? colors : [{ name: 'Qora', hex: '#111111' }],
      badge: (form.badge || null) as Product['badge'],
      rating: editing?.rating ?? 5, sales: editing?.sales ?? 0,
      stock: Number(form.stock) || 0,
      createdAt: editing?.createdAt || new Date().toISOString().slice(0, 10),
    };
    try {
      await saveProduct(product);
      showToast(editing ? 'Mahsulot yangilandi' : 'Mahsulot qo‘shildi');
      setShowForm(false); await load();
    } catch (err: any) {
      setError('Saqlashda xatolik: ' + (err?.message || 'qaytadan urinib ko‘ring'));
    } finally { setSaving(false); }
  };

  const remove = async (p: Product) => {
    if (!confirm(`"${p.name}"ni o‘chirishni tasdiqlaysizmi?`)) return;
    await deleteProduct(p.id);
    showToast('Mahsulot o‘chirildi');
    await load();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <AdminNav />
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black">Mahsulotlar ({products.length})</h2>
        <button onClick={openNew} className="flex items-center gap-1.5 rounded-full bg-black px-4 py-2.5 text-sm font-bold text-white hover:bg-neutral-800">
          <Plus size={17} /> Qo‘shish
        </button>
      </div>

      {loading ? <p className="mt-6 text-neutral-400">Yuklanmoqda...</p> : (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-neutral-50 text-neutral-500">
              <tr>
                <th className="p-4">Mahsulot</th><th className="p-4">Kategoriya</th>
                <th className="p-4">Narx</th><th className="p-4">Qoldiq</th><th className="p-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                        {p.image.startsWith('data:') ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                        ) : (
                          <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold">{p.name}</p>
                        <p className="text-xs text-neutral-400">{p.badge || '—'} • {p.sales} sotilgan</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">{CATEGORY_LABELS[p.category]}</td>
                  <td className="p-4 font-bold whitespace-nowrap">
                    {formatPrice(p.price)}
                    {p.oldPrice && <span className="block text-xs font-normal text-red-600 line-through">{formatPrice(p.oldPrice)}</span>}
                  </td>
                  <td className="p-4">{p.stock} ta</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="rounded-full border p-2 hover:bg-neutral-100" aria-label="Tahrirlash"><Pencil size={16} /></button>
                      <button onClick={() => remove(p)} className="rounded-full border p-2 text-red-600 hover:bg-red-50" aria-label="O‘chirish"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-neutral-400">Mahsulotlar yo‘q. Birinchi mahsulotni qo‘shing.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onClick={() => setShowForm(false)}>
          <form onSubmit={submit} onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black">{editing ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}</h3>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-full bg-neutral-100 p-2"><X size={18} /></button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-bold">Nomi *</label>
                <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Masalan: Erkaklar hoodie" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">Kategoriya</label>
                <select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })}>
                  <option value="men">Erkaklar</option><option value="women">Ayollar</option><option value="kids">Bolalar</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">Belgisi</label>
                <select className={inputCls} value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })}>
                  <option value="">— yo‘q —</option><option>Yangi</option><option>Mashhur</option><option>Chegirma</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">Narx (so‘m) *</label>
                <input type="number" min="0" className={inputCls} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="199000" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">Eski narx (chegirma uchun)</label>
                <input type="number" min="0" className={inputCls} value={form.oldPrice} onChange={(e) => setForm({ ...form, oldPrice: e.target.value })} placeholder="249000" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">Qoldiq (dona)</label>
                <input type="number" min="0" className={inputCls} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold">O‘lchamlar (vergul bilan)</label>
                <input className={inputCls} value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-bold">Ranglar (Nomi: #hex, vergul bilan)</label>
                <input className={inputCls} value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} placeholder="Qora: #111111, Oq: #ffffff" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-bold">Tavsif</label>
                <textarea rows={3} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-bold">Rasm *</label>
                <input className={inputCls} value={form.image.startsWith('data:') ? '' : form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://... rasm havolasi" />
                <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-400 py-3 text-sm font-semibold hover:bg-neutral-50">
                  <Upload size={16} /> Kompyuterdan yuklash
                  <input type="file" accept="image/*" className="hidden" onChange={onFile} />
                </label>
                {form.image && (
                  <div className="relative mt-3 h-36 w-full overflow-hidden rounded-xl bg-neutral-100">
                    {form.image.startsWith('data:') ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={form.image} alt="Yangi mahsulot" className="h-full w-full object-cover" />
                    ) : (
                      <Image src={form.image} alt="Yangi mahsulot" fill className="object-cover" />
                    )}
                  </div>
                )}
              </div>
            </div>
            {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 rounded-full border py-3 font-bold">Bekor qilish</button>
              <button disabled={saving} className="flex-1 rounded-full bg-black py-3 font-bold text-white hover:bg-neutral-800 disabled:opacity-50">
                {saving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

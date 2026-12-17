'use client';
import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import type { CartItem } from './types';

interface CartCtx {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  toast: string;
  showToast: (msg: string) => void;
}
const Ctx = createContext<CartCtx | null>(null);
const keyOf = (i: CartItem) => `${i.productId}|${i.size}|${i.color}`;
export const cartKey = keyOf;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState('');
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem('ss_cart') || '[]')); } catch {}
    setLoaded(true);
  }, []);
  // loaded bo'lmaguncha yozmaymiz — aks holda ilk renderdagi [] savatchani o'chirib yuboradi
  useEffect(() => { if (loaded) localStorage.setItem('ss_cart', JSON.stringify(items)); }, [items, loaded]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  }, []);

  const add = useCallback((item: CartItem) => {
    setItems((prev) => {
      const k = keyOf(item);
      const found = prev.find((x) => keyOf(x) === k);
      if (found) return prev.map((x) => (keyOf(x) === k ? { ...x, qty: x.qty + item.qty } : x));
      return [...prev, item];
    });
    showToast('Savatchaga qo‘shildi');
  }, [showToast]);

  const remove = (key: string) => setItems((p) => p.filter((x) => keyOf(x) !== key));
  const setQty = (key: string, qty: number) =>
    qty <= 0 ? remove(key) : setItems((p) => p.map((x) => (keyOf(x) === key ? { ...x, qty } : x)));
  const clear = () => setItems([]);

  return (
    <Ctx.Provider value={{
      items, add, remove, setQty, clear, showToast, toast,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.price * i.qty, 0),
    }}>
      {children}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-soft animate-bounce">
          ✓ {toast}
        </div>
      )}
    </Ctx.Provider>
  );
}
export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart CartProvider ichida ishlatilishi kerak');
  return c;
};

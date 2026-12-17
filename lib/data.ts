import { DEMO_PRODUCTS } from './demo-products';
import { supabase, isSupabaseConfigured } from './supabase';
import type { Product, Order } from './types';

const PRODUCTS_KEY = 'ss_products';
const ORDERS_KEY = 'ss_orders';

function loadLocalProducts(): Product[] {
  if (typeof window === 'undefined') return DEMO_PRODUCTS;
  const raw = localStorage.getItem(PRODUCTS_KEY);
  if (raw === null) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEMO_PRODUCTS));
    return DEMO_PRODUCTS;
  }
  try { return JSON.parse(raw); } catch { return DEMO_PRODUCTS; }
}
function saveLocalProducts(p: Product[]) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(p));
}
function loadLocalOrders(): Order[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch { return []; }
}
function saveLocalOrders(o: Order[]) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(o));
}

/** Supabase sozlangan bo'lsa bazadan, aks holda localStorage/demo'dan oladi. */
export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('products').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      return data.map((r: any) => ({
        id: r.id, name: r.name, category: r.category, price: Number(r.price),
        oldPrice: r.old_price ? Number(r.old_price) : null, image: r.image,
        description: r.description || '', sizes: r.sizes || [], colors: r.colors || [],
        badge: r.badge || null, rating: Number(r.rating || 5), sales: r.sales || 0,
        stock: r.stock ?? 0, createdAt: r.created_at,
      }));
    }
  }
  return loadLocalProducts();
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function saveProduct(p: Product): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const row: Record<string, unknown> = {
      name: p.name, category: p.category,
      price: p.price, old_price: p.oldPrice, image: p.image, description: p.description,
      sizes: p.sizes, colors: p.colors, badge: p.badge, stock: p.stock,
    };
    // id UUID bo'lsa uni ishlatamiz (upsert), demo id ('p1') bo'lsa DB yangi UUID beradi
    if (UUID_RE.test(p.id)) row.id = p.id;
    const { error } = await supabase.from('products').upsert(row, { onConflict: 'id' });
    if (error) throw new Error(error.message);
    return;
  }
  const list = loadLocalProducts();
  const idx = list.findIndex((x) => x.id === p.id);
  if (idx >= 0) list[idx] = p; else list.unshift(p);
  saveLocalProducts(list);
}

export async function deleteProduct(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  saveLocalProducts(loadLocalProducts().filter((x) => x.id !== id));
}

export async function createOrder(order: Order): Promise<void> {
  const local = loadLocalOrders();
  local.unshift(order);
  saveLocalOrders(local);
  if (isSupabaseConfigured && supabase) {
    await supabase.from('orders').insert({
      id: order.id, customer_name: order.customerName, phone: order.phone,
      address: order.address, comment: order.comment || null,
      items: order.items, total: order.total, delivery_fee: order.deliveryFee,
      status: order.status,
    });
  }
}

export async function getOrders(): Promise<Order[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (data && data.length) {
      return data.map((r: any) => ({
        id: r.id, customerName: r.customer_name, phone: r.phone, address: r.address,
        comment: r.comment, items: r.items || [], total: Number(r.total),
        deliveryFee: Number(r.delivery_fee), status: r.status, createdAt: r.created_at,
      }));
    }
  }
  return loadLocalOrders();
}

export async function updateOrderStatus(id: string, status: Order['status']): Promise<void> {
  const list = loadLocalOrders().map((o) => (o.id === id ? { ...o, status } : o));
  saveLocalOrders(list);
  if (isSupabaseConfigured && supabase) {
    await supabase.from('orders').update({ status }).eq('id', id);
  }
}
export { loadLocalProducts, loadLocalOrders };

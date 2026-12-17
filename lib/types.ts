export type Category = 'men' | 'women' | 'kids';
export type ProductColor = { name: string; hex: string };
export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number | null;
  image: string;
  description: string;
  sizes: string[];
  colors: ProductColor[];
  badge?: 'Yangi' | 'Mashhur' | 'Chegirma' | null;
  rating: number;
  sales: number;
  stock: number;
  createdAt: string;
}
export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  qty: number;
}
export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  comment?: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  status: OrderStatus;
  createdAt: string;
}
export const CATEGORY_LABELS: Record<Category, string> = {
  men: 'Erkaklar',
  women: 'Ayollar',
  kids: 'Bolalar',
};
export const formatPrice = (n: number) =>
  n.toLocaleString('uz-UZ').replace(/,/g, ' ') + " so'm";
export const FREE_DELIVERY_FROM = 500000;
export const DELIVERY_FEE = 25000;

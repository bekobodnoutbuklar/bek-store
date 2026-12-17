import type { Product } from './types';
const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=900&auto=format&fit=crop`;
const adultSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const kidSizes = ['3-4', '5-6', '7-8', '9-10', '11-12'];
const c = (name: string, hex: string) => ({ name, hex });

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'p1', name: 'Klassik oq futbolka — Erkaklar', category: 'men',
    price: 149000, oldPrice: 199000, image: img('1521572163474-6864f9cf17ab'),
    description: '100% paxta, yumshoq va havo o‘tkazadigan mato. Kundalik kiyim uchun ideal tanlov.',
    sizes: adultSizes, colors: [c('Oq', '#ffffff'), c('Qora', '#111111'), c('Kulrang', '#9ca3af')],
    badge: 'Mashhur', rating: 4.8, sales: 1240, stock: 48, createdAt: '2026-11-20',
  },
  {
    id: 'p2', name: 'Klassik jinsi shim — Erkaklar', category: 'men',
    price: 329000, oldPrice: null, image: img('1542272604-787c3835535d'),
    description: 'Slim fit, elastik denim. Uzoq xizmat qiladi, rangini yo‘qotmaydi.',
    sizes: ['30', '32', '34', '36', '38'], colors: [c("Ko'k", '#2563eb'), c('Qora', '#111111')],
    badge: 'Mashhur', rating: 4.7, sales: 980, stock: 35, createdAt: '2026-11-18',
  },
  {
    id: 'p3', name: 'Hoodie premium — Erkaklar', category: 'men',
    price: 279000, oldPrice: 350000, image: img('1556821840-3a63f95609a7'),
    description: 'Qalin, issiq hoodie. Kapyushonli, kanguru cho‘ntak. Kuz-qish uchun mos.',
    sizes: adultSizes, colors: [c('Bej', '#d6c7ae'), c('Qora', '#111111'), c('Yashil', '#3f6212')],
    badge: 'Chegirma', rating: 4.9, sales: 860, stock: 27, createdAt: '2026-12-01',
  },
  {
    id: 'p4', name: 'Rasmiy ko‘ylak — Erkaklar', category: 'men',
    price: 259000, oldPrice: null, image: img('1596755094514-f87e34085b2c'),
    description: 'Ofis va tadbirlar uchun eleganta ko‘ylak. Oson dazmollanadi.',
    sizes: adultSizes, colors: [c('Oq', '#ffffff'), c("Ko'k", '#bfdbfe')],
    badge: 'Yangi', rating: 4.6, sales: 410, stock: 60, createdAt: '2026-12-10',
  },
  {
    id: 'p5', name: 'Yozgi yengil ko‘ylak — Ayollar', category: 'women',
    price: 349000, oldPrice: 449000, image: img('1496747611176-843222e1e57c'),
    description: 'Yengil, nafis siluet. Yozgi mavsum uchun havo o‘tkazadigan mato.',
    sizes: ['XS', 'S', 'M', 'L'], colors: [c('Oq', '#ffffff'), c('Bej', '#d6c7ae'), c('Qizil', '#dc2626')],
    badge: 'Chegirma', rating: 4.9, sales: 1520, stock: 22, createdAt: '2026-11-25',
  },
  {
    id: 'p6', name: 'Moda palto — Ayollar', category: 'women',
    price: 599000, oldPrice: null, image: img('1529139574466-a303027c1d8b'),
    description: 'Zamonaviy kesim, premium material. Har qanday uslub bilan mos tushadi.',
    sizes: ['S', 'M', 'L', 'XL'], colors: [c('Qora', '#111111'), c('Bej', '#d6c7ae'), c('Kulrang', '#9ca3af')],
    badge: 'Yangi', rating: 4.8, sales: 530, stock: 15, createdAt: '2026-12-12',
  },
  {
    id: 'p7', name: 'Trikotaj bluzka — Ayollar', category: 'women',
    price: 229000, oldPrice: 289000, image: img('1572804013309-59a88b7e92f1'),
    description: 'Yumshoq trikotaj, qulay bichim. Kundalik va ofis uchun.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: [c('Kulrang', '#9ca3af'), c('Oq', '#ffffff'), c('Qora', '#111111')],
    badge: 'Mashhur', rating: 4.7, sales: 890, stock: 44, createdAt: '2026-11-28',
  },
  {
    id: 'p8', name: 'Street uslubi — Ayollar', category: 'women',
    price: 389000, oldPrice: null, image: img('1515886657613-9f3515b0c78f'),
    description: 'Shahar uslubidagi zamonaviy to‘plam. Fotogenik va qulay.',
    sizes: ['S', 'M', 'L'], colors: [c('Qora', '#111111'), c('Oq', '#ffffff')],
    badge: 'Yangi', rating: 4.6, sales: 320, stock: 19, createdAt: '2026-12-14',
  },
  {
    id: 'p9', name: 'Bolalar futbolkalar to‘plami', category: 'kids',
    price: 139000, oldPrice: 179000, image: img('1503919545889-aef636e10ad4'),
    description: 'Yumshoq paxta, bolalar terisiga zarar yetkazmaydi. 3 dona to‘plam.',
    sizes: kidSizes, colors: [c('Oq', '#ffffff'), c("Ko'k", '#2563eb'), c('Qizil', '#dc2626')],
    badge: 'Mashhur', rating: 4.9, sales: 2100, stock: 120, createdAt: '2026-11-15',
  },
  {
    id: 'p10', name: 'Bolalar kiyim to‘plami', category: 'kids',
    price: 199000, oldPrice: null, image: img('1519238263530-99bdd11df2ea'),
    description: 'Yorqin ranglardagi qulay to‘plam. Har kuni kiyish uchun.',
    sizes: kidSizes, colors: [c('Bej', '#d6c7ae'), c('Yashil', '#22c55e'), c('Oq', '#ffffff')],
    badge: 'Yangi', rating: 4.8, sales: 640, stock: 85, createdAt: '2026-12-08',
  },
  {
    id: 'p11', name: 'Bolalar hoodie — iliq', category: 'kids',
    price: 179000, oldPrice: 229000, image: img('1622290291468-a28f7a7dc6a8'),
    description: 'Ichki tomoni yumshoq, issiq hoodie. Bolalar uchun xavfsiz material.',
    sizes: kidSizes, colors: [c('Kulrang', '#9ca3af'), c('Qora', '#111111'), c('Bej', '#d6c7ae')],
    badge: 'Chegirma', rating: 4.7, sales: 760, stock: 52, createdAt: '2026-12-02',
  },
  {
    id: 'p12', name: 'Teri kurtka — Erkaklar', category: 'men',
    price: 899000, oldPrice: 1099000, image: img('1551028719-00167b16eac5'),
    description: 'Premium teri kurtka. Sovuqqa chidamli, zamonaviy ko‘rinish.',
    sizes: ['M', 'L', 'XL', 'XXL'], colors: [c("Jigarrang", '#92400e'), c('Qora', '#111111')],
    badge: 'Mashhur', rating: 5.0, sales: 430, stock: 8, createdAt: '2026-11-10',
  },
];

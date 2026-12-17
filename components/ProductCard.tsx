import Link from 'next/link';
import Image from 'next/image';
import { Star, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice, CATEGORY_LABELS } from '@/lib/types';

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  return (
    <Link href={`/product/${product.id}`}
      className="group block overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-soft hover:-translate-y-1 duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image src={product.image} alt={product.name} fill sizes="(max-width:640px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {product.badge && (
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold text-white ${product.badge === 'Chegirma' ? 'bg-red-600' : product.badge === 'Yangi' ? 'bg-black' : 'bg-neutral-700'}`}>
              {product.badge}
            </span>
          )}
          {discount > 0 && <span className="rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white">-{discount}%</span>}
          {product.stock <= 10 && product.stock > 0 && (
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold">Faqat {product.stock} qoldi</span>
          )}
          {product.stock === 0 && (
            <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-bold text-white">Tugagan</span>
          )}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/85 p-2.5 text-white opacity-0 transition group-hover:opacity-100">
          <ShoppingBag size={17} />
        </span>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          {CATEGORY_LABELS[product.category]}
        </p>
        <h3 className="mt-1 line-clamp-1 font-semibold leading-snug">{product.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-neutral-500">
          <Star size={13} className="fill-yellow-400 text-yellow-400" /> {product.rating.toFixed(1)}
          <span>• {product.sales} ta sotilgan</span>
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-black">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-sm text-neutral-400 line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </div>
        <p className="mt-1 text-xs text-neutral-400 line-clamp-1">
          O‘lchamlar: {product.sizes.join(', ')}
        </p>
        <div className="mt-2 flex gap-1.5">
          {product.colors.slice(0, 5).map((c) => (
            <span key={c.name} title={c.name} className="h-4 w-4 rounded-full border border-neutral-300" style={{ background: c.hex }} />
          ))}
        </div>
      </div>
    </Link>
  );
}

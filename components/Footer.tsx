import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Send, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <p className="text-xl font-black">STYLE<span className="text-neutral-500">SHOP</span></p>
          <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
            Erkaklar, ayollar va bolalar uchun zamonaviy premium kiyimlar. Sifat va qulaylik bir joyda.
          </p>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="Instagram" className="rounded-full bg-white/10 p-2 hover:bg-white/20"><Instagram size={17} /></a>
            <a href="#" aria-label="Telegram" className="rounded-full bg-white/10 p-2 hover:bg-white/20"><Send size={17} /></a>
            <a href="#" aria-label="YouTube" className="rounded-full bg-white/10 p-2 hover:bg-white/20"><Youtube size={17} /></a>
          </div>
        </div>
        <div>
          <p className="font-bold mb-3">Do‘kon</p>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li><Link href="/shop?category=men" className="hover:text-white">Erkaklar kiyimlari</Link></li>
            <li><Link href="/shop?category=women" className="hover:text-white">Ayollar kiyimlari</Link></li>
            <li><Link href="/shop?category=kids" className="hover:text-white">Bolalar kiyimlari</Link></li>
            <li><Link href="/shop" className="hover:text-white">Barcha mahsulotlar</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold mb-3">Mijozlarga</p>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li><Link href="/cart" className="hover:text-white">Savatcha</Link></li>
            <li><Link href="/checkout" className="hover:text-white">Buyurtma berish</Link></li>
            <li>Yetkazib berish: 1–3 kun</li>
            <li>7 kun ichida qaytarish</li>
          </ul>
        </div>
        <div>
          <p className="font-bold mb-3">Aloqa</p>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex gap-2"><Phone size={16} /> +998 90 123 45 67</li>
            <li className="flex gap-2"><Mail size={16} /> info@styleshop.uz</li>
            <li className="flex gap-2"><MapPin size={16} /> Toshkent sh., Amir Temur ko‘chasi 1</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-neutral-500">
        © 2026 STYLE SHOP. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}

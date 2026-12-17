import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/lib/store';

export const metadata: Metadata = {
  title: 'STYLE SHOP — Erkaklar, ayollar va bolalar kiyimlari',
  description: 'STYLE SHOP internet-do‘koni: premium kiyimlar, tez yetkazib berish, qulay to‘lov.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="min-h-screen flex flex-col antialiased">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

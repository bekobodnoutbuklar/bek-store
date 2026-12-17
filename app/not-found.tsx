import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-black">404</p>
      <p className="mt-3 text-neutral-500">Sahifa topilmadi.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-semibold text-white">Bosh sahifaga qaytish</Link>
    </div>
  );
}

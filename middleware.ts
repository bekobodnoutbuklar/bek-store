import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// /admin/* sahifalari cookie tekshiruvisiz ochilmaydi (login sahifasidan tashqari)
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const ok = req.cookies.get('ss_admin')?.value === '1';
    if (!ok) {
      const url = req.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*'] };

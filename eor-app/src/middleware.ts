import { NextRequest, NextResponse } from 'next/server';

const PROTECTED_PREFIX = '/dashboard';

export function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith(PROTECTED_PREFIX)) return NextResponse.next();

  const token = req.cookies.get('eor_session')?.value;
  if (!token) {
    const url = new URL('/login', req.url);
    url.searchParams.set('next', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};

import { NextRequest, NextResponse } from 'next/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth-tokens';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow auth pages and public assets
  if (
    pathname === '/login' ||
    pathname === '/admin/login' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/videos')
  ) {
    return NextResponse.next();
  }

  // 1. Protect Admin Pages (/admin/:path*)
  if (pathname.startsWith('/admin')) {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('role', 'admin');
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    const { valid, role } = await verifySessionToken(sessionCookie);
    if (!valid) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('role', 'admin');
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Only allow admin role to access /admin
    if (role !== 'admin') {
      const accountUrl = new URL('/my-account', request.url);
      accountUrl.searchParams.set('error', 'unauthorized_admin');
      return NextResponse.redirect(accountUrl);
    }

    return NextResponse.next();
  }

  // 2. Protect Customer Account Pages (/my-account/:path*)
  if (pathname.startsWith('/my-account')) {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    const { valid } = await verifySessionToken(sessionCookie);
    if (!valid) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // 3. Protect mutating API requests (POST, PUT, DELETE for media, icons, portfolio)
  const isApiMutation =
    (pathname.startsWith('/api/media') ||
      pathname.startsWith('/api/icons') ||
      pathname.startsWith('/api/portfolio')) &&
    ['POST', 'PUT', 'DELETE'].includes(request.method);

  if (isApiMutation) {
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      return NextResponse.json({ success: false, error: 'غير مصرح لك بتعديل البيانات.' }, { status: 401 });
    }

    const { valid, role } = await verifySessionToken(sessionCookie);
    if (!valid || role !== 'admin') {
      return NextResponse.json({ success: false, error: 'صلاحية المدير مطلوبة لتعديل قاعدة البيانات.' }, { status: 403 });
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/my-account/:path*',
    '/api/media/:path*',
    '/api/icons/:path*',
    '/api/portfolio/:path*',
  ],
};

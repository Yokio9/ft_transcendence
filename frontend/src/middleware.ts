import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token');
  if (request.nextUrl.pathname === '/' && !token) {
    return NextResponse.redirect(new URL('/signIn', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
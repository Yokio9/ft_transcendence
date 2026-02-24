import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const token = request.cookies.get('token');

  if (request.nextUrl.pathname === '/' && !token) {
    return NextResponse.redirect(new URL('/signIn', request.url));
  }

  if (request.nextUrl.pathname === '/' && token) {
    return NextResponse.redirect(new URL('/gameMode', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
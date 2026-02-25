import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const session = request.cookies.get('_intra_42_session_production');

  if (request.nextUrl.pathname === '/' && !session) {
    return NextResponse.redirect(new URL('/signIn', request.url));
  }

  if (request.nextUrl.pathname === '/' && session) {
    return NextResponse.redirect(new URL('/gameMode', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
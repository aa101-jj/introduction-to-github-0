import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  
  if (url.pathname.startsWith('/admin')) {
    const authCookie = request.cookies.get('fante_admin_auth');
    
    if (!authCookie || authCookie.value !== 'authenticated') {
      url.pathname = '/nexus-admin'; // New secret admin access path
      return NextResponse.redirect(url);
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};

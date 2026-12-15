import { NextResponse, type NextRequest } from 'next/server';

/**
 * Split hosting:
 *  - Public site (Vercel): ADMIN_ENABLED=false → /admin behaves as if it did not exist.
 *  - Admin host (Hostinger): ADMIN_ONLY=true → everything except /admin redirects to the
 *    public site, so the copy there never competes with it in Google.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin && process.env.ADMIN_ENABLED === 'false') {
    return NextResponse.rewrite(new URL('/admin-disabled-404', req.url), { status: 404 });
  }
  if (!isAdmin && process.env.ADMIN_ONLY === 'true') {
    if (pathname === '/robots.txt') {
      return new NextResponse('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain' } });
    }
    const target = process.env.NEXT_PUBLIC_SITE_URL;
    if (target) return NextResponse.redirect(new URL(pathname + req.nextUrl.search, target), 308);
    return NextResponse.redirect(new URL('/admin', req.url));
  }
  return NextResponse.next();
}

// Skip Next.js internals, static files and icons.
export const config = { matcher: ['/((?!_next/|favicon|icon|apple-icon|.*\\.(?:png|jpg|jpeg|svg|webp|ico|woff2?)$).*)'] };

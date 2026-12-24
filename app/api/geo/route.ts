export const dynamic = 'force-dynamic';

/** The visitor's country from their IP address, as reported by the host. Nothing is stored. */
export function GET(req: Request) {
  const country = req.headers.get('x-vercel-ip-country') ?? req.headers.get('cf-ipcountry') ?? '';
  return Response.json({ country: /^[A-Z]{2}$/.test(country) ? country : '' }, { headers: { 'Cache-Control': 'private, no-store' } });
}

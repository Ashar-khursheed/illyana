import type { MetadataRoute } from 'next';
import { getSettings } from '@/lib/data';
import { site } from '@/lib/site';

export const revalidate = 3600;

// Search engines and AI answer engines are welcome everywhere except the API and the admin panel.
const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
const PRIVATE = ['/api/', '/admin'];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings();
  // Extra "Disallow: /path" lines from Admin → SEO are added to the wildcard rule.
  const extra = settings.robotsExtra.split('\n').map(l => l.match(/^\s*disallow:\s*(\S+)/i)?.[1]).filter((p): p is string => !!p);
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: [...PRIVATE, ...extra] },
      ...AI_CRAWLERS.map(userAgent => ({ userAgent, allow: '/', disallow: PRIVATE })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

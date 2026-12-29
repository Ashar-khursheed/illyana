import type { MetadataRoute } from 'next';
import { getLegalPages, getPublishedPosts, getSeoMap, getServiceDates, getServices, getSettings } from '@/lib/data';
import { focusPages } from '@/lib/focus-pages';
import { site } from '@/lib/site';

type Freq = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
export const revalidate = 3600;

/** Built from live content. Admin → SEO can remove a URL or change its priority and frequency. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, dates, posts, legal, seo, settings] = await Promise.all([getServices(), getServiceDates(), getPublishedPosts(), getLegalPages(), getSeoMap(), getSettings()]);
  const entries: { path: string; priority: number; changeFrequency: Freq; lastModified?: Date }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/ai-automation', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/work', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/case-studies', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/resources', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
    ...services.map(s => ({ path: `/${s.slug}`, priority: 0.9, changeFrequency: 'monthly' as Freq, lastModified: dates[s.slug] ? new Date(dates[s.slug]) : undefined })),
    ...focusPages.map(p => ({ path: `/${p.slug}`, priority: 0.9, changeFrequency: 'monthly' as Freq })),
    ...posts.map(p => ({ path: `/blog/${p.slug}`, priority: 0.7, changeFrequency: 'monthly' as Freq, lastModified: new Date(p.updatedAt) })),
    ...legal.map(l => ({ path: `/${l.slug}`, priority: 0.3, changeFrequency: 'yearly' as Freq, lastModified: new Date(l.updatedAt) })),
    ...settings.sitemapExtra.filter(Boolean).map(u => ({ path: u, priority: 0.5, changeFrequency: 'monthly' as Freq })),
  ];
  return entries
    .filter(e => seo[e.path]?.inSitemap !== false && !seo[e.path]?.noindex)
    .map(e => {
      const o = seo[e.path];
      return {
        url: e.path.startsWith('http') ? e.path : `${site.url}${e.path === '/' ? '' : e.path}`,
        // Only real content dates: a build-time date on every page teaches Google to ignore the field.
        lastModified: e.lastModified,
        changeFrequency: (o?.changefreq as Freq) || e.changeFrequency,
        priority: o ? o.priority : e.priority,
      };
    });
}

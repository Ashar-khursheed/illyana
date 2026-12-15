import type { Metadata } from 'next';
import { getSeo } from './data';
import { site } from './site';

/**
 * Page metadata with admin overrides: Admin → SEO can replace the title, description,
 * social image and canonical of any path, or hide it from search engines.
 */
export async function pageMetadata(path: string, d: { title: string; description: string; image?: string; type?: 'website' | 'article' }): Promise<Metadata> {
  const o = await getSeo(path);
  const title = o?.title || d.title;
  const description = o?.description || d.description;
  const image = o?.ogImage || d.image;
  const canonical = o?.canonical || path;
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: { type: d.type ?? 'website', url: canonical, siteName: site.name, title, description, ...(image ? { images: [image] } : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(image ? { images: [image] } : {}) },
    ...(o?.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

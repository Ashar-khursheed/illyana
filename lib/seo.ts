import type { Metadata } from 'next';
import { getSeo } from './data';
import { site } from './site';

/** Default share card (app/opengraph-image.tsx) for pages without their own image. */
const SHARE_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, type: 'image/png', alt: site.name };

/**
 * Page metadata with admin overrides: Admin → SEO can replace the title, description,
 * social image and canonical of any path, or hide it from search engines.
 */
export async function pageMetadata(path: string, d: { title: string; description: string; image?: string | false; type?: 'website' | 'article' }): Promise<Metadata> {
  const o = await getSeo(path);
  const title = o?.title || d.title;
  const description = o?.description || d.description;
  // `false` = the route has its own opengraph-image file, which Next.js adds only when none is set here.
  const image = o?.ogImage || (d.image === false ? undefined : d.image || SHARE_IMAGE);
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

/** Title of the 404 page (the root layout adds " | ilyana Digital"). */
export const NOT_FOUND_META: Metadata = { title: 'Page not found' };

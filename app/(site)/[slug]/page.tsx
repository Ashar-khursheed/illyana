import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FocusPage } from '@/components/landing/FocusPage';
import { LandingPage } from '@/components/landing/LandingPage';
import { getService, getServices } from '@/lib/data';
import { focusPage, focusPages } from '@/lib/focus-pages';
import { NOT_FOUND_META, pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

// Pages are pre-built for every service and refreshed when the admin panel saves changes.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  return [...(await getServices()), ...focusPages].map(l => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const focus = focusPage(slug);
  if (focus) return pageMetadata(`/${slug}`, { title: focus.title, description: focus.description });
  const l = await getService(slug);
  if (!l) return NOT_FOUND_META;
  return pageMetadata(`/${l.slug}`, { title: l.metaTitle, description: l.metaDescription, image: false });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const focus = focusPage(slug);
  if (focus) return <FocusPage p={focus} />;
  const l = await getService(slug);
  if (!l) notFound();
  return <LandingPage l={l} />;
}

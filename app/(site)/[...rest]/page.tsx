import { notFound } from 'next/navigation';
import { NOT_FOUND_META } from '@/lib/seo';

export const metadata = NOT_FOUND_META;

/** Any address no other route handles (e.g. /a/b) shows the site's own 404 page. */
export default function Unknown() {
  notFound();
}

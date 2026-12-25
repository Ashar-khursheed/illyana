import { PageHero, PageShell } from '@/components/site/PageShell';
import { NOT_FOUND_META } from '@/lib/seo';

export const metadata = NOT_FOUND_META;

/** 404 page inside the normal site header and footer. */
export default function NotFound() {
  return (
    <PageShell path="" className="pg pg--404">
      <PageHero crumb="Page not found" eyebrow="404" title="Page not found." sub="This page does not exist or has moved. Try one of these instead:">
        <div className="nf-links reveal-up">
          <a href="/services" className="btn">Services</a>
          <a href="/pricing" className="btn btn--ghost">Pricing</a>
          <a href="/contact" className="btn btn--ghost">Contact</a>
        </div>
      </PageHero>
    </PageShell>
  );
}

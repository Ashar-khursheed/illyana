import { groups, priceText } from '@/lib/catalog';
import { getCatalog, getHome, getPublishedPosts, getServices, getSettings } from '@/lib/data';
import { markets, offers } from '@/lib/focus-pages';
import { serviceMenu } from '@/lib/landings';
import { site } from '@/lib/site';

// llms.txt — a plain-text brief that AI answer engines (ChatGPT, Claude, Perplexity, Gemini) can quote.
// Built from the same live content as the website, so it never drifts.
export const revalidate = 3600;

export async function GET() {
  const [services, catalog, home, settings, posts] = await Promise.all([getServices(), getCatalog(), getHome(), getSettings(), getPublishedPosts()]);
  const body = `# ${site.legalName}

> ${site.description}

Website: ${site.url}
Email: ${settings.email}
WhatsApp: ${settings.whatsappDisplay}
Office: ${settings.address}

## Services
${serviceMenu(services).map(g => `### ${g.name} — ${g.tagline}\n${g.items.map(s => `- [${s.nav}](${site.url}/${s.slug}): ${s.metaDescription}`).join('\n')}`).join('\n\n')}

## Special offers
${offers.map(o => `- [${o.eyebrow}](${site.url}/${o.slug}): ${o.description}`).join('\n')}

## Countries
${markets.map(m => `- [${m.nav}](${site.url}/${m.slug}): ${m.description}`).join('\n')}

## Pricing (starting prices; Global in USD, Pakistan in PKR)
${groups.map(g => `### ${g.name} (${g.billing})\n${catalog.filter(c => c.group === g.id).map(c => `- ${c.name}: ${priceText(c, 'global')} | ${priceText(c, 'pk')} — ${c.includes}. Timeline: ${c.timeline}.`).join('\n')}`).join('\n\n')}

Payment terms: 50% advance for projects, balance by milestones and in full before go-live. Monthly services are billed in advance, month-to-month with no lock-in: cancel with 30 days’ written notice. Prices exclude taxes, third-party costs and ad spend.

## How we work
${home.steps.map(s => `- ${s.when} — ${s.title}: ${s.body}`).join('\n')}

## Principles
${home.pillars.map(p => `- ${p.title}: ${p.body}`).join('\n')}

## Partnership
${home.partnership.title} ${home.partnership.accent} ${home.partnership.lede}
${home.partnership.models.map(m => `- ${m.tag}: ${m.body}`).join('\n')}

## Guides
${posts.map(p => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.excerpt}`).join('\n')}

## Policies
- Privacy Policy: ${site.url}/privacy-policy
- Terms of Service: ${site.url}/terms-of-service
- Refund & Cancellation Policy: ${site.url}/refund-and-cancellation-policy
- Cookie Policy: ${site.url}/cookie-policy
- Disclaimer: ${site.url}/disclaimer

## FAQ
${home.faqs.map(f => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });

/** Markdown → HTML for blog posts and legal pages. Content is written by admins only. */
export function renderMarkdown(md: string) {
  return marked.parse(md, { async: false }) as string;
}

/** Heading list for a table of contents, with the same slugs the renderer gives headings. */
export function headings(md: string) {
  return md.split('\n').filter(l => /^##\s/.test(l)).map(l => {
    const text = l.replace(/^##\s+/, '').trim();
    return { text, id: slugify(text) };
  });
}

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Adds ids to <h2> tags so the table of contents can link to them. */
export function withHeadingIds(html: string) {
  return html.replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => `<h2 id="${slugify(inner.replace(/<[^>]+>/g, ''))}">${inner}</h2>`);
}

export const readingMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).length / 220));

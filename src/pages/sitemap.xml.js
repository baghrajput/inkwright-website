// Static sitemap generated at build time from the page files. No dependency needed.
import { SITE } from '../site.config.mjs';
import { ARTICLES } from '../data/articles.mjs';

export function GET() {
  const pages = Object.keys(import.meta.glob('./**/*.astro'))
    .filter((p) => !p.includes('[') && !p.endsWith('404.astro'))
    .map((p) => p.replace(/^\.\//, '/').replace(/index\.astro$/, '').replace(/\.astro$/, '/'));
  const urls = [...pages, ...ARTICLES.map((a) => `/insights/${a.slug}/`)].sort();
  const pri = (u) => (u === '/' ? '1.0' : /cheque|solutions|agentic|document|enterprise|banking|integrations/.test(u) ? '0.9' : '0.6');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u, SITE.url).href}</loc><priority>${pri(u)}</priority></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}

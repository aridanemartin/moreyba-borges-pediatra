import type { APIRoute } from 'astro';

// Los buscadores pueden rastrear (así leen el «noindex» de cada página mientras la web
// no sea indexable); el sitemap solo se anuncia cuando PUBLIC_INDEXABLE es "true".
export const GET: APIRoute = ({ site }) => {
  const indexable = import.meta.env.PUBLIC_INDEXABLE === 'true';
  const sitemap = indexable ? `\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n` : '';
  return new Response(`User-agent: *\nAllow: /\nDisallow: /admin\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

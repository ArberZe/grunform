import type { APIRoute } from 'astro';
import { isSiteLive, site } from '@/data/site';

export const GET: APIRoute = () => {
  const body = isSiteLive
    ? `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap-index.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

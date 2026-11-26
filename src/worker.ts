import type { Env } from './worker-env';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('content-type') ?? '';

    if (!response.ok || !contentType.includes('text/html')) {
      return response;
    }

    const url = new URL(request.url);
    const pathname = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `https://habari.uk${pathname}`;
    const html = await response.text();
    const routeAwareHtml = html
      .replace(
        /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i,
        `<link rel="canonical" href="${canonicalUrl}" />`,
      )
      .replace(
        /(<meta\b(?=[^>]*\bproperty=["']og:url["'])[^>]*\bcontent=["'])[^"']*(["'][^>]*>)/i,
        `$1${canonicalUrl}$2`,
      );

    const headers = new Headers(response.headers);
    headers.delete('content-length');
    headers.delete('content-encoding');
    headers.delete('etag');
    headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    headers.set('Pragma', 'no-cache');
    headers.set('Expires', '0');

    return new Response(routeAwareHtml, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

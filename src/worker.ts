import type { Env } from './worker-env';

// This table is generated at build time from the public sitemap and the
// application's own tool directory. It gives bots meaningful metadata even
// when they do not execute the React application.
import { routeMeta } from './generated/routeMeta';

const ORIGIN = 'https://habari.uk';

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceMeta(html: string, attribute: 'name' | 'property', key: string, value: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tagPattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${escapedKey}["'])[^>]*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  return tagPattern.test(html) ? html.replace(tagPattern, () => tag) : html.replace('</head>', () => `  ${tag}\n</head>`);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const normalized = pathname === '/index.html' ? '/' : pathname;
    const publicHost = url.hostname === 'habari.uk' || url.hostname === 'www.habari.uk';
    if ((request.method === 'GET' || request.method === 'HEAD') &&
        ((publicHost && (url.protocol !== 'https:' || url.hostname !== 'habari.uk')) ||
         (Object.prototype.hasOwnProperty.call(routeMeta, normalized) && normalized !== url.pathname))) {
      const target = new URL(url.href);
      if (publicHost) { target.protocol = 'https:'; target.hostname = 'habari.uk'; target.port = ''; }
      target.pathname = normalized;
      return Response.redirect(target.href, 301);
    }
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('content-type') ?? '';

    // Static assets, including PDF resources and Google verification files, must never fall back to an HTML SPA page.
    // Keep successful assets' native caching; failed asset requests are not cacheable.
    if ((/^(?:\/(?:assets|pdfjs|share|images|icons)(?:\/|$))/.test(pathname) || ['/ads.txt','/robots.txt','/sitemap.xml','/favicon.svg'].includes(pathname)) && (contentType.includes('text/html') || response.status >= 400)) {
      const status = response.status >= 400 ? response.status : 404;
      return new Response(request.method === 'HEAD' ? null : 'Asset unavailable', {
        status,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
      });
    }
    if (!response.ok || !contentType.includes('text/html')) return response;

    const canonicalUrl = `${ORIGIN}${pathname}`;
    const meta = Object.prototype.hasOwnProperty.call(routeMeta, pathname) ? routeMeta[pathname] : undefined;
    let html = await response.text();
    if (!meta && pathname !== '/404.html') {
      const fallbackUrl = new URL('/404.html', url);
      const fallback = await env.ASSETS.fetch(new Request(fallbackUrl, { method: 'GET' }));
      if (fallback.headers.get('content-type')?.includes('text/html')) html = await fallback.text();
    }
    if (meta) {
      html = html.replace(/<title>[^<]*<\/title>/i, () => `<title>${escapeHtml(meta.title)}</title>`);
      html = replaceMeta(html, 'name', 'description', meta.description);
      html = replaceMeta(html, 'property', 'og:title', meta.title);
      html = replaceMeta(html, 'property', 'og:description', meta.description);
      html = replaceMeta(html, 'name', 'twitter:title', meta.title);
      html = replaceMeta(html, 'name', 'twitter:description', meta.description);
    } else if (pathname !== '/') {
      html = replaceMeta(html, 'name', 'robots', 'noindex, follow');
    }
    html = html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, () => `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    html = replaceMeta(html, 'property', 'og:url', canonicalUrl);
    const imageKey = meta && pathname !== '/' ? pathname.slice(1).replace(/\//g, '--') : 'home';
    const imageUrl = `${ORIGIN}/share/${imageKey}.png`;
    html = replaceMeta(html, 'property', 'og:image', imageUrl);
    html = replaceMeta(html, 'property', 'og:image:width', '1200');
    html = replaceMeta(html, 'property', 'og:image:height', '630');
    html = replaceMeta(html, 'property', 'og:image:type', 'image/png');
    html = replaceMeta(html, 'property', 'og:image:alt', meta?.title ?? 'HABARI online tools');
    html = replaceMeta(html, 'name', 'twitter:card', 'summary_large_image');
    html = replaceMeta(html, 'name', 'twitter:image', imageUrl);

    const headers = new Headers(response.headers);
    if (!meta) headers.set('X-Robots-Tag', 'noindex, follow');
    headers.delete('content-length');
    headers.delete('content-encoding');
    headers.delete('etag');
    // HTML must reference the current build. The versioned JS/CSS assets
    // above retain their normal caching, so this does not disable asset caching.
    headers.set('Cache-Control', 'no-store');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    return new Response(request.method === 'HEAD' ? null : html, { status: meta ? response.status : 404, headers });
  },
};

import { routeMeta } from '../generated/routeMeta';
import { useEffect } from 'react';
import { useLocation } from '@/lib/router';

const SITE_NAME = 'HABARI';
const CANONICAL_ORIGIN = 'https://habari.uk';

interface DocumentMeta {
  title: string;
  description: string;
}

function setMetaContent(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useDocumentMeta({ title, description }: DocumentMeta): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const meta = Object.prototype.hasOwnProperty.call(routeMeta, path) ? routeMeta[path] : undefined;
    const fullTitle = meta?.title ?? (title === SITE_NAME ? title : `${title} | ${SITE_NAME}`);
    const pageDescription = meta?.description ?? description;
    setMetaContent('meta[name="robots"]', 'name', 'robots', meta ? 'index, follow' : 'noindex, follow');
    document.title = fullTitle;
    setMetaContent('meta[name="description"]', 'name', 'description', pageDescription);
    setMetaContent('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaContent('meta[property="og:description"]', 'property', 'og:description', pageDescription);

    // Canonical metadata uses the preferred host and pathname only; it does not redirect visitors.
    const canonicalPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = new URL(canonicalPath || '/', CANONICAL_ORIGIN).toString();
    setMetaContent('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    const image = `${CANONICAL_ORIGIN}/share/${meta && path !== '/' ? path.slice(1).replace(/\//g, '--') : 'home'}.png`;
    setMetaContent('meta[property="og:image"]', 'property', 'og:image', image);
    setMetaContent('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, pathname]);
}

import { useEffect } from 'react';
import { ADSENSE_CLIENT_ID, ADSENSE_ENABLED } from '@/lib/ads';

export function AdSenseAutoAds() {
  useEffect(() => {
    if (!ADSENSE_ENABLED || !ADSENSE_CLIENT_ID) return;

    // index.html may already load the publisher script for site verification.
    // Reuse it rather than injecting a duplicate when Auto ads are enabled.
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
    );
    if (existingScript) {
      existingScript.id = existingScript.id || 'habari-adsense-script';
      return;
    }

    const script = document.createElement('script');
    script.id = 'habari-adsense-script';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
    document.head.appendChild(script);
  }, []);

  return null;
}

import { useEffect } from 'react';
import { ADSENSE_CLIENT_ID, ADSENSE_ENABLED } from '@/lib/ads';

export function AdSenseAutoAds() {
  useEffect(() => {
    // This component is the only owner of the AdSense script.
    // It does nothing while approval and consent requirements remain unverified.
    if (!ADSENSE_ENABLED || !ADSENSE_CLIENT_ID) return;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
    );
    if (existingScript) return;

    const script = document.createElement('script');
    script.id = 'habari-adsense-script';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
    document.head.appendChild(script);
  }, []);

  return null;
}

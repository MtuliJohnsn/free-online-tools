import { useEffect } from 'react';
import { ADSENSE_CLIENT_ID, ADSENSE_ENABLED } from '@/lib/ads';

export function AdSenseAutoAds() {
  useEffect(() => {
    if (!ADSENSE_ENABLED || !ADSENSE_CLIENT_ID) return;

    const scriptId = 'habari-adsense-script';
    if (document.getElementById(scriptId)) return;

    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
    document.head.appendChild(script);
  }, []);

  return null;
}

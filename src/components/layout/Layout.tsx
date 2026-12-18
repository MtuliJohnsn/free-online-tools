import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useLocation } from '@/lib/router';
import { toolRouteKind } from '@/data/routeKinds';
import { COLOR_KEY, RECENT_TOOLS_KEY, nextSiteColor, readSiteColor, parseRecentTools, recentAfterVisit } from '@/lib/sitePreferences';

const isUtility = (slug: string) => toolRouteKind(slug) === 'utility';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [color, setColor] = useState(() => {
    try { return readSiteColor(window.localStorage.getItem(COLOR_KEY)); }
    catch { return readSiteColor(null); }
  });

  function cycleColor() {
    const next = nextSiteColor(color.id);
    setColor(next);
    try { window.localStorage.setItem(COLOR_KEY, next.id); } catch { /* The choice still works during this visit. */ }
  }

  useEffect(() => {
    const slug = /^\/tools\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1];
    if (!slug || !isUtility(slug)) return;
    try {
      const previous = parseRecentTools(window.localStorage.getItem(RECENT_TOOLS_KEY), isUtility);
      const next = recentAfterVisit(previous, slug, isUtility);
      window.localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(next));
    } catch { /* Recent tools are optional on browsers that deny storage. */ }
  }, [pathname]);

  const palette = {
    '--habari-accent': color.accent,
    '--habari-deep': color.deep,
    '--habari-wash': color.wash,
    '--habari-line': color.border,
    '--habari-ink': color.ink,
    '--habari-canvas': color.canvas,
    '--habari-surface': color.surface,
  } as CSSProperties;

  return (
    <div className="habari-site flex min-h-screen flex-col" data-habari-color={color.id} style={palette}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--habari-accent)] focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header color={color} onCycleColor={cycleColor}/>
      <main id="main" tabIndex={-1} className="habari-page-canvas flex-1 min-w-0">
        {children}
      </main>
      <Footer />
    </div>
  );
}

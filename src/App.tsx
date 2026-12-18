import { Component, lazy, Suspense, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from 'react';
import { Layout } from '@/components/layout/Layout';
import { toolRouteKind } from '@/data/routeKinds';
import { useLocation } from '@/lib/router';
import { claimChunkReload, isChunkLoadError } from '@/lib/deploymentRecovery';

import { AdSenseAutoAds } from '@/components/AdSenseAutoAds';

const loadGuidesPage = () => import('@/pages/GuidesPage').then((m) => ({ default: m.GuidesPage }));
const GuidesPage = lazy(loadGuidesPage);
const loadGamesPage = () => import('@/pages/GamesPage').then(m => ({ default: m.GamesPage }));
const GamesPage = lazy(loadGamesPage);
const loadHomePage = () => import('@/pages/HomePage').then((m) => ({ default: m.HomePage }));
const HomePage = lazy(loadHomePage);
const loadAboutPage = () => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }));
const AboutPage = lazy(loadAboutPage);
const loadAIToolsPage = () => import('@/pages/AIToolsPage').then((m) => ({ default: m.AIToolsPage }));
const AIToolsPage = lazy(loadAIToolsPage);
const loadAICreativeToolsPage = () => import('@/pages/AICreativeToolsPage').then((m) => ({ default: m.AICreativeToolsPage }));
const AICreativeToolsPage = lazy(loadAICreativeToolsPage);
const loadAIToolGuide = () => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide }));
const AIToolGuide = lazy(loadAIToolGuide);
const loadAllToolsPage = () => import('@/pages/UnifiedToolsPage').then((m) => ({ default: m.UnifiedToolsPage }));
const AllToolsPage = lazy(loadAllToolsPage);
const loadContactPage = () => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }));
const ContactPage = lazy(loadContactPage);
const loadFreeMoviesPage = () => import('@/pages/FreeMoviesPage').then((m) => ({ default: m.FreeMoviesPage }));
const FreeMoviesPage = lazy(loadFreeMoviesPage);
const loadNotFoundPage = () => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }));
const NotFoundPage = lazy(loadNotFoundPage);
const loadPrivacyPage = () => import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }));
const PrivacyPage = lazy(loadPrivacyPage);
const loadTermsPage = () => import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage }));
const TermsPage = lazy(loadTermsPage);
const loadToolPage = () => import('@/pages/ToolPage').then((m) => ({ default: m.UtilityRoute }));
const ToolPage = lazy(loadToolPage);
const loadToolFinderPage = () => import('@/pages/ToolFinderPage').then((m) => ({ default: m.ToolFinderPage }));
const ToolFinderPage = lazy(loadToolFinderPage);

class PageErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; errorMessage: string }> {
  state = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error.message || 'Unknown rendering error' };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error('HABARI page failed to render:', error, _info);
    // The boundary receives real page failures, unlike hover prefetch failures.
    // Browsers may deny sessionStorage access; in that case leave the manual retry visible.
    try {
      if (claimChunkReload(error, window.sessionStorage, navigator.onLine)) {
        window.location.reload();
      }
    } catch {
      // Manual reload is always available.
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">This page could not be displayed</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">{isChunkLoadError(this.state.errorMessage)
            ? 'This page may need the latest files. Check your connection and reload to try again.'
            : 'Please reload this page or use the navigation to try another tool.'}</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-6 rounded-xl bg-primary-700 px-5 py-3 text-sm font-bold text-white hover:bg-primary-800">Reload page</button>
        </section>
      );
    }
    return this.props.children;
  }
}

function renderRoute(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return <HomePage />;
  if (segments[0] === 'guides' && segments.length <= 2) return <GuidesPage key={pathname} slug={segments[1]} />;
  if (segments[0] === 'tools' && segments.length === 1) return <AllToolsPage />;
  if (segments[0] === 'tools' && segments.length === 2) {
    const kind = toolRouteKind(segments[1]);
    if (!kind) return <NotFoundPage />;
    return kind === 'ai'
      ? <AIToolGuide key={segments[1]} />
      : <ToolPage key={segments[1]} slug={segments[1]} />;
  }
  if (segments.length === 1) {
    switch (segments[0]) {
      case 'games':
        return <GamesPage />;
      case 'about':
        return <AboutPage />;
      case 'ai-tools':
        return <AIToolsPage />;
      case 'ai-creative-tools':
        return <AICreativeToolsPage />;
      case 'contact':
        return <ContactPage />;
      case 'free-movies':
        return <FreeMoviesPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      case 'tool-finder':
        return <ToolFinderPage />;
    }
  }
  return <NotFoundPage />;
}

function prefetchPage(path: string) {
  const routes: Record<string, () => Promise<unknown>> = {
    '/': loadHomePage, '/tools': loadAllToolsPage, '/about': loadAboutPage, '/ai-tools': loadAIToolsPage,
    '/ai-creative-tools': loadAICreativeToolsPage, '/contact': loadContactPage,
    '/free-movies': loadFreeMoviesPage, '/privacy': loadPrivacyPage,
    '/terms': loadTermsPage, '/tool-finder': loadToolFinderPage, '/guides': loadGuidesPage, '/games': loadGamesPage,
  };
  const slug = /^\/tools\/([^/]+)\/?$/.exec(path)?.[1];
  const kind = slug ? toolRouteKind(slug) : undefined;
  const load = path.startsWith('/guides/') ? loadGuidesPage : kind ? (kind === 'ai' ? loadAIToolGuide : loadToolPage) : routes[path.replace(/\/$/, '') || '/'];
  if (load) void load().catch(() => { /* Navigation retains its normal error handling. */ });
  if(kind==='utility'&&slug) void import('@/data/tools').then(m=>m.preloadTool(slug)).catch(()=>undefined);
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  if (!visible) return null;
  return (
    <button type="button" aria-label="Back to top" title="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
      className="group fixed right-4 z-40 flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg shadow-indigo-950/25 transition duration-200 hover:from-indigo-500 hover:to-violet-600 active:scale-95 motion-safe:hover:-translate-y-1 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 sm:w-auto sm:px-4"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-7 7 7-7 7 7" /></svg>
      <span className="hidden text-sm font-semibold sm:inline">Back to top</span>
    </button>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const previousPath=useRef(pathname);
  useEffect(()=>{if(previousPath.current!==pathname){previousPath.current=pathname;document.getElementById('main')?.focus({preventScroll:true});}},[pathname]);
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType ?? '')) return;
    const warm = (event: Event) => {
      if (event instanceof PointerEvent && event.pointerType !== 'mouse') return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.origin !== location.origin || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      prefetchPage(anchor.pathname);
    };
    document.addEventListener('pointerover', warm, { passive: true });
    document.addEventListener('focusin', warm);
    return () => {
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('focusin', warm);
    };
  }, []);
  return (
    <Layout>
      <AdSenseAutoAds />
      <BackToTop />
      <PageErrorBoundary key={pathname}>
        <Suspense fallback={<div role="status" className="flex min-h-[60vh] items-center justify-center px-6 text-sm font-semibold text-slate-500">Loading HABARI page…</div>}>
          {renderRoute(pathname)}
        </Suspense>
      </PageErrorBoundary>
    </Layout>
  );
}

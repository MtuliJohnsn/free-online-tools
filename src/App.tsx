import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { Layout } from '@/components/layout/Layout';
import { findTool } from '@/data/tools';
import { useLocation } from '@/lib/router';
import { HomePage } from '@/pages/HomePage';
import { AdSenseAutoAds } from '@/components/AdSenseAutoAds';

const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AIToolsPage = lazy(() => import('@/pages/AIToolsPage').then((m) => ({ default: m.AIToolsPage })));
const AICreativeToolsPage = lazy(() => import('@/pages/AICreativeToolsPage').then((m) => ({ default: m.AICreativeToolsPage })));
const AIToolGuide = lazy(() => import('@/pages/tools/AIToolGuide').then((m) => ({ default: m.AIToolGuide })));
const AllToolsPage = lazy(() => import('@/pages/UnifiedToolsPage').then((m) => ({ default: m.UnifiedToolsPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FreeMoviesPage = lazy(() => import('@/pages/FreeMoviesPage').then((m) => ({ default: m.FreeMoviesPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('@/pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const ToolPage = lazy(() => import('@/pages/ToolPage').then((m) => ({ default: m.ToolPage })));
const ToolFinderPage = lazy(() => import('@/pages/ToolFinderPage').then((m) => ({ default: m.ToolFinderPage })));

class PageErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; errorMessage: string }> {
  state = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error.message || 'Unknown rendering error' };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error('HABARI page failed to render:', error, _info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">This page could not be displayed</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">A page component failed to render. The technical message below will help us identify the problem.</p>
          <p className="mt-4 max-w-full break-words rounded-lg bg-slate-100 px-4 py-3 font-mono text-xs text-slate-700">{this.state.errorMessage}</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-6 rounded-xl bg-primary-700 px-5 py-3 text-sm font-bold text-white hover:bg-primary-800">Reload page</button>
        </main>
      );
    }
    return this.props.children;
  }
}

function renderRoute(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return <HomePage />;
  if (segments[0] === 'tools' && segments.length === 1) return <AllToolsPage />;
  if (segments[0] === 'tools' && segments.length === 2) {
    const tool = findTool(segments[1]);
    if (!tool) return <NotFoundPage />;
    return tool.category === 'ai'
      ? <AIToolGuide key={tool.slug} />
      : <ToolPage key={tool.slug} tool={tool} />;
  }
  if (segments.length === 1) {
    switch (segments[0]) {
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

export default function App() {
  const { pathname } = useLocation();
  return (
    <Layout>
      <AdSenseAutoAds />
      <PageErrorBoundary>
        <Suspense fallback={<div role="status" className="flex min-h-[60vh] items-center justify-center px-6 text-sm font-semibold text-slate-500">Loading HABARI page…</div>}>
          {renderRoute(pathname)}
        </Suspense>
      </PageErrorBoundary>
    </Layout>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, Palette, X } from 'lucide-react';
import { nextSiteColor, type SiteColor } from '@/lib/sitePreferences';
import { Link, useLocation } from '@/lib/router';
import { Logo } from '@/components/layout/Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/tools', label: 'All tools' },
  { to: '/guides', label: 'Guides' },
  { to: '/games', label: 'Free Games' },
  { to: '/ai-tools', label: 'AI directory' },
  { to: '/ai-creative-tools', label: 'Creative AI' },
  { to: '/tool-finder', label: 'Tool finder' },
  { to: '/free-movies', label: 'Free Movies' },
  { to: '/about', label: 'About' },
];

function isActive(pathname: string, to: string, search: string): boolean {
  if(to==='/games')return pathname==='/games'||(pathname==='/tools'&&new URLSearchParams(search).get('workflow')==='games');
  if(to==='/tools'&&new URLSearchParams(search).get('workflow')==='games')return false;
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header({ color, onCycleColor }: { color: SiteColor; onCycleColor: () => void }) {
  const { pathname,search } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef=useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname,search]);

  useEffect(()=>{
    if(!menuOpen)return;
    function onKey(event:KeyboardEvent){if(event.key==='Escape'){setMenuOpen(false);toggleRef.current?.focus();}}
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[menuOpen]);
  return (
    <header className={`sticky top-0 z-40 border-b border-slate-200 bg-white/95 text-slate-900 backdrop-blur-xl transition-shadow ${scrolled ? 'shadow-md shadow-slate-900/5' : ''}`}>
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6">
        <div className="shrink-0 text-slate-950"><Logo /></div>
        <nav aria-label="Main navigation" className="hidden min-w-0 xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={isActive(pathname, item.to,search) ? 'page' : undefined}
                  className={`rounded-lg px-2 py-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${isActive(pathname,item.to,search) ? 'bg-[var(--habari-wash)] text-[var(--habari-deep)]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" data-testid="color-cycle" aria-label="Change website color" title={color.name + ' · next: ' + nextSiteColor(color.id).name} onClick={onCycleColor}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--habari-line)] bg-[var(--habari-wash)] text-[var(--habari-accent)] hover:border-[var(--habari-accent)] focus-visible:ring-[var(--habari-accent)]">
            <Palette className="h-5 w-5" aria-hidden="true"/>
          </button>
          <span role="status" className="sr-only" data-testid="current-site-color">Current color: {color.name}</span>
          <Link to="/contact" className="hidden min-h-11 items-center gap-1 rounded-xl bg-[var(--habari-accent)] px-3 py-2.5 text-[13px] font-bold text-white hover:bg-[var(--habari-deep)] xl:inline-flex whitespace-nowrap">
            Contact <ArrowRight className="h-4 w-4" aria-hidden="true"/>
          </Link>
          <button ref={toggleRef} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 xl:hidden"
            aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-4 py-3 xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {[...NAV_ITEMS, { to: '/contact', label: 'Contact us' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={isActive(pathname,item.to,search) ? 'page' : undefined} onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-medium ${isActive(pathname,item.to,search) ? 'bg-[var(--habari-wash)] text-[var(--habari-deep)]' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

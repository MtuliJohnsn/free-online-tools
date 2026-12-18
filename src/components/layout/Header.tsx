import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from '@/lib/router';
import { Logo } from '@/components/layout/Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/tools', label: 'All tools' },
  { to: '/guides', label: 'Guides' },
  { to: '/tools?workflow=games', label: 'Free Games' },
  { to: '/ai-tools', label: 'AI directory' },
  { to: '/ai-creative-tools', label: 'Creative AI' },
  { to: '/tool-finder', label: 'Tool finder' },
  { to: '/free-movies', label: 'Free Movies' },
  { to: '/about', label: 'About' },
];

function isActive(pathname: string, to: string, search: string): boolean {
  if(to==='/tools?workflow=games')return pathname==='/tools'&&new URLSearchParams(search).get('workflow')==='games';
  if(to==='/tools'&&new URLSearchParams(search).get('workflow')==='games')return false;
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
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
    <header className={`sticky top-0 z-40 border-b border-indigo-100/10 bg-[#11172b]/95 text-white backdrop-blur-xl transition-shadow ${scrolled ? 'shadow-lg shadow-black/25' : ''}`}>
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="[&_a]:text-white [&_svg]:text-cyan-200"><Logo /></div>
        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={isActive(pathname, item.to,search) ? 'page' : undefined}
                  className={`rounded-lg px-2.5 py-2.5 text-sm font-semibold transition-colors ${isActive(pathname,item.to,search) ? 'bg-white/10 text-white ring-1 ring-white/10' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/contact" className="hidden min-h-11 items-center gap-2 rounded-xl border border-indigo-300/25 bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/30 transition hover:bg-indigo-400 xl:inline-flex">
          Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <button ref={toggleRef} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 xl:hidden"
          aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
      {menuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#11172b] px-4 py-3 xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {[...NAV_ITEMS, { to: '/contact', label: 'Contact us' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={isActive(pathname,item.to,search) ? 'page' : undefined} onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-medium ${isActive(pathname,item.to,search) ? 'bg-white/10 text-white ring-1 ring-white/10' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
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

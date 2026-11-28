import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from '@/lib/router';
import { Logo } from '@/components/layout/Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/tools', label: 'All Tools' },
  { to: '/tool-finder', label: 'Tool Finder' },
  { to: '/#ai-tools', label: 'AI Tools' },
  { to: '/ai-creative-tools', label: 'Creative AI' },
  { to: '/free-movies', label: 'Free Movies' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function isActive(pathname: string, hash: string, to: string): boolean {
  if (to === '/#ai-tools') return pathname === '/' && hash === '#ai-tools';
  if (to === '/') return pathname === '/' && hash !== '#ai-tools';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/[0.07] bg-[#090d15]/90 text-white backdrop-blur-xl transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-black/25' : ''
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="[&_a]:text-white [&_svg]:text-cyan-200">
          <Logo />
        </div>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, hash, item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'border border-indigo-300/15 bg-indigo-300/10 text-indigo-100'
                        : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition hover:bg-white/[0.08] xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/[0.07] bg-[#090d15] px-4 py-3 xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, hash, item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition ${
                      active ? 'bg-indigo-300/10 text-indigo-100' : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

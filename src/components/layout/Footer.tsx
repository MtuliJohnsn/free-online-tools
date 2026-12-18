const CATEGORIES = [{id:'calculators',name:'Calculators'},{id:'text',name:'Text Tools'},{id:'datetime',name:'Date & Time'},{id:'productivity',name:'Productivity'},{id:'developer',name:'Developer Tools'},{id:'ai',name:'AI Tools'}] as const;
import { Link } from '@/lib/router';
import { Logo } from '@/components/layout/Logo';

const COMPANY_LINKS = [
  { to: '/guides', label: 'Practical Guides' },
  { to: '/tools', label: 'All Online Tools' },
  { to: '/games', label: 'Free Games' },
  { to: '/tool-finder', label: 'Tool Finder' },
  { to: '/ai-tools', label: 'AI Tools Library' },
  { to: '/ai-creative-tools', label: 'Creative AI' },
  { to: '/free-movies', label: 'Free Movie Guide' },
  { to: '/about', label: 'About HABARI' },
  { to: '/contact', label: 'Contact Us' },
];

const LEGAL_LINKS = [
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms and Conditions' },
];

const linkClass = 'text-sm text-slate-300 transition-colors hover:text-white';

export function Footer() {
  return (
    <footer className="habari-global-footer relative overflow-hidden border-t border-white/[0.15] bg-[var(--habari-ink)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-white/[0.05] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="flex flex-col gap-5 rounded-3xl border border-white/15 bg-white/[0.075] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div><h2 className="text-xl font-semibold tracking-tight text-white">Find the right tool</h2><p className="mt-2 text-sm leading-6 text-slate-300">Browse calculators, study tools, developer utilities and independent AI guides.</p></div>
          <Link to="/tool-finder" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[var(--habari-deep)] hover:bg-[var(--habari-wash)]">Find a tool</Link>
        </div>
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-white">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-200">
            Practical digital skills, independent AI guides, free browser tools and games.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-200">Tools</h2>
          <ul className="mt-5 space-y-3">
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link to={`/tools?category=${category.id}`} className={linkClass}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-200">Explore HABARI</h2>
          <ul className="mt-5 space-y-3">
            {COMPANY_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-200">Legal</h2>
          <ul className="mt-5 space-y-3">
            {LEGAL_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/[0.07]">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs tracking-wide text-slate-200 sm:px-6">
          © 2026 HABARI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import type { ReactNode } from 'react';
import { Link } from '@/lib/router';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden border-b border-white/10 bg-[#0b1020] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_12%,rgba(99,102,241,0.34),transparent_42%),radial-gradient(ellipse_at_88%_82%,rgba(34,211,238,0.16),transparent_34%),linear-gradient(125deg,#0b1020_0%,#11152a_55%,#17132d_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-20 bg-[linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
        <nav aria-label="Page breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-300"><Link to="/" className="hover:text-white hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{eyebrow ?? title}</span></nav>
        {eyebrow ? (
          <p className="inline-flex items-center rounded-full border border-cyan-200/20 bg-white/[0.07] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100 shadow-sm backdrop-blur">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {description}
          </p>
        ) : null}
        {children}
        <div aria-hidden="true" className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300" />
      </div>
    </header>
  );
}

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
    <header className="habari-masthead habari-page-header relative overflow-hidden text-white">
      <div className="relative mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:py-12">
        <nav aria-label="Page breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300"><Link to="/" className="hover:text-white hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{eyebrow ?? title}</span></nav>
        {eyebrow ? (
          <p className="inline-flex items-center rounded-full border border-cyan-200/20 bg-white/[0.07] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100 shadow-sm backdrop-blur">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}

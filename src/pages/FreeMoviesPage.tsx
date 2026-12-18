import { useMemo, useState } from 'react';
import { ArrowUpRight, Clapperboard, Film, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { MOVIE_SITES, type MovieSiteAccess } from '@/data/movieSites';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { PageHeader } from '@/components/PageHeader';

type Filter = 'All services' | MovieSiteAccess;

const FILTERS: Filter[] = ['All services', 'Free to watch', 'Ad-supported', 'Free with account', 'Library card'];

const ACCESS_STYLES: Record<MovieSiteAccess, string> = {
  'Library card': 'border-violet-200 bg-violet-50 text-violet-700',
  'Free to watch': 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'Free with account': 'border-blue-200 bg-blue-50 text-blue-700',
  'Ad-supported': 'border-amber-200 bg-amber-50 text-amber-700',
};

const CARD_ACCENTS = [
  'from-blue-950 via-indigo-950 to-slate-900',
  'from-slate-900 via-cyan-950 to-blue-950',
  'from-violet-950 via-slate-900 to-indigo-950',
  'from-slate-900 via-rose-950 to-orange-950',
  'from-slate-900 via-sky-950 to-cyan-950',
  'from-emerald-950 via-slate-900 to-teal-950',
];


export function FreeMoviesPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<Filter>('All services');

  useDocumentMeta({
    title: 'Where to Watch Free Movies Legally | HABARI Streaming Guide',
    description: 'Compare free and ad-supported movie streaming services, understand account requirements and check which official platforms may be available in your region.',
  });

  const filteredSites = useMemo(() => {
    const term = search.trim().toLowerCase();
    return MOVIE_SITES.filter((site) => {
      const matchesFilter = activeFilter === 'All services' || site.access === activeFilter;
      const matchesSearch = !term || [site.name, site.description, site.access].some((value) => value.toLowerCase().includes(term));
      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  return (
    <div className="habari-content-page">
      <PageHeader
        eyebrow="HABARI movie guide"
        title="Find your next movie night."
        description="Explore free movie streaming services, compare what each one offers, and head straight to its official website."
      >
        <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3 py-1.5 font-medium">
            <ShieldCheck className="h-4 w-4 text-success-600" aria-hidden="true" />
            Official providers and archive guidance
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3 py-1.5 font-medium">
            <Sparkles className="h-4 w-4 text-primary-700" aria-hidden="true" />
            Free services
          </span>
        </div>
      </PageHeader>

      <section className="habari-masthead relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Your next watch starts here</p>
            <h2 className="mt-3 max-w-xl text-3xl font-black leading-tight text-white sm:text-4xl">
              Great stories. More ways to watch. <span className="text-cyan-300">No subscription required.</span>
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-300">
              Explore free offerings from official providers and a historical archive. Availability and rights depend on the specific title and region.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-900 via-slate-900 to-cyan-950 p-7 shadow-2xl">
            <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-cyan-200 ring-1 ring-white/15">
                <Clapperboard className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-3xl font-black text-white">{MOVIE_SITES.length}</p>
                <p className="text-sm text-slate-300">services to explore</p>
              </div>
            </div>
            <div className="relative mt-6 flex items-center gap-2 text-sm font-medium text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Provider links with access guidance
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-2xl font-bold text-navy-900">How to find a legally available film</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-700">
          <li>Choose an official service below and check whether it operates in your country.</li>
          <li>Search for the film by title and release year on that service. A listing elsewhere does not establish streaming availability.</li>
          <li>Check whether the title is included free with ads, requires an account or participating library card, or requires a rental or subscription.</li>
          <li>For archive uploads, check the rights statement for the individual film. Age alone does not establish public-domain status.</li>
        </ol>
        <p className="mt-4 text-slate-600">HABARI does not host movies or verify the current availability or licensing of individual titles. Avoid unofficial mirrors and unexpected download prompts.</p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><h3 className="text-xl font-bold text-navy-900">Compare access options before opening a service</h3><p className="mt-2 leading-7 text-slate-600">Match the type of access to your circumstances, then confirm the specific title, region and playback conditions on the provider’s official website. This is an editorial decision aid, not a live catalog or a guarantee that a particular film is free.</p><div className="mt-4 grid gap-4 sm:grid-cols-2"><article className="rounded-xl bg-slate-50 p-4"><h4 className="font-bold text-navy-900">Free with advertising</h4><p className="mt-2 text-sm leading-6 text-slate-700">Examples: Tubi, Pluto TV and the free section of YouTube Movies. Check that the title specifically says free, rather than showing a rental or paid subscription offer. Regional catalogs and sign-in requirements may differ.</p></article><article className="rounded-xl bg-slate-50 p-4"><h4 className="font-bold text-navy-900">Account and streaming library</h4><p className="mt-2 text-sm leading-6 text-slate-700">Example: Plex. Distinguish free streaming from any paid features or personal media library. Review current account settings and service availability instead of assuming every listed item is included.</p></article><article className="rounded-xl bg-slate-50 p-4"><h4 className="font-bold text-navy-900">Library participation</h4><p className="mt-2 text-sm leading-6 text-slate-700">Examples: Kanopy and Hoopla. Search your own library’s website for digital services, verify your membership and check title-specific borrowing rules. Do not enter your card on an unofficial mirror.</p></article><article className="rounded-xl bg-slate-50 p-4"><h4 className="font-bold text-navy-900">Archives and historical material</h4><p className="mt-2 text-sm leading-6 text-slate-700">Example: Internet Archive. Read the individual item's rights or license statement and check whether your intended use is permitted. An old release date alone does not prove public-domain status in your jurisdiction.</p></article></div><h4 className="mt-6 font-bold text-navy-900">A worked example</h4><p className="mt-2 leading-7 text-slate-700">Imagine you are looking for a documentary for a family movie night and have a public library card. First check the library’s own digital-resource listing. If its participating streaming service does not carry the film, check an official ad-supported service. Match the title and release year, check whether it is included at no cost, and look for captions or accessibility options that your household needs. Stop if the only authorized option is a rental or unavailable in your location. The goal is lawful access, not finding an unofficial copy.</p></div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-700">Explore platforms</p>
            <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl">Where to watch for free</h2>
            <p className="mt-2 text-slate-600">Search by service name or filter by how access works. Check the official provider for regional availability, account requirements and title-specific rights. HABARI does not host films.</p>
          </div>
          <p className="text-sm font-medium text-slate-500" aria-live="polite">
            Showing {filteredSites.length} of {MOVIE_SITES.length} services
          </p>
        </div>

        <div className="mt-7">
          <label htmlFor="movie-service-search" className="sr-only">Search movie services</label>
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="movie-service-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search Tubi, Kanopy, library card..."
              className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-slate-900 shadow-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter movie services">
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={selected}
                className={selected
                  ? 'rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-sm'
                  : 'rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-700'}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {filteredSites.length > 0 ? (
          <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredSites.map((site) => {
              const originalIndex = MOVIE_SITES.findIndex((item) => item.name === site.name);
              return (
                <li key={site.name} data-movie-service={site.name} className="habari-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className={`relative flex min-h-28 items-end overflow-hidden bg-gradient-to-br ${CARD_ACCENTS[originalIndex % CARD_ACCENTS.length]} p-6`}>
                    <div className="absolute -right-5 -top-8 h-36 w-36 rounded-full border-[18px] border-white/5" />
                    <div className="absolute right-6 top-5 text-white/10">
                      <Film className="h-24 w-24" aria-hidden="true" />
                    </div>
                    <div className="relative flex w-full items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur">
                        <Clapperboard className="h-6 w-6" aria-hidden="true" />
                      </span>
                      
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-navy-900">{site.name}</h3>
                      <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${ACCESS_STYLES[site.access]}`}>
                        {site.access}
                      </span>
                    </div>
                    <p className="mt-3 leading-relaxed text-slate-600">{site.description}</p>
                    <div className="mt-4 flex-1 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
                      <h4 className="font-semibold text-navy-900">Before watching</h4>
                      <p className="mt-1">{site.beforeWatching}</p>
                    </div>
                    <a href={site.sourceUrl} target="_blank" rel="noopener noreferrer" data-movie-source={site.name}
                      className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary-700 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                      {site.sourceLabel}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <a
                      href={site.url}
                      data-movie-provider={site.name}
                      aria-label={site.name === 'Internet Archive' ? 'Visit Internet Archive Prelinger collection (opens in a new tab)' : 'Visit ' + site.name + ' official website (opens in a new tab)'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-200"
                    >
                      {site.name === 'Internet Archive' ? 'Explore the Prelinger collection' : 'Visit official website'}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <Film className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-bold text-navy-900">No services found</h3>
            <p className="mt-2 text-sm text-slate-600">Try another search or clear your filters.</p>
            <button
              type="button"
              onClick={() => { setSearch(''); setActiveFilter('All services'); }}
              className="mt-5 rounded-lg border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
            >
              Clear search and filters
            </button>
          </div>
        )}

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-success-600" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-navy-900">Choose an official free option</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                <li>For instant streaming, start with an ad-supported service and check how it labels paid rentals or subscriptions.</li>
                <li>If you have a participating library card, check Kanopy or Hoopla for borrowing limits and regional availability.</li>
                <li>For YouTube, open its movies catalog and select a title from the free collection rather than a paid rental. <a href="https://support.google.com/youtube/answer/16618963" target="_blank" rel="noopener noreferrer" className="font-semibold underline">YouTube’s official free-movies information</a> explains where the collection is offered.</li>
                <li>Check the rights statement on each archive item; a file being available online does not establish permission to download or redistribute it.</li>
              </ul>
              <h3 className="mt-5 font-bold text-navy-900">Watch safely and legally</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                HABARI does not host, upload, or stream movies. We provide links to third-party services. Always use their official websites,
                check availability in your country, and review their terms before creating an account.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm leading-6 text-slate-600">
          Provider documentation and access notes reviewed December 18, 2026. This is a guide to finding lawful options, not a title-by-title rights audit or a playback test. If an archive item lacks clear permission, do not assume it is authorized. See the <a href="https://help.archive.org/help/rights/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Internet Archive rights guidance</a> for its own explanation.
        </p>
      </section>
    </div>
  );
}

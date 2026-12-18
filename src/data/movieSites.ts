export type MovieSiteAccess = 'Free to watch' | 'Free with account' | 'Ad-supported' | 'Library card';

export type MovieSite = {
  name: string;
  url: string;
  description: string;
  access: MovieSiteAccess;
  sourceUrl: string;
  sourceLabel: string;
  beforeWatching: string;
};

export const MOVIE_SITES: MovieSite[] = [
  {
    name: 'Internet Archive',
    url: 'https://archive.org/details/prelinger',
    description: 'Explore historical films in the Prelinger collection. Internet Archive does not guarantee the rights of individual uploads; verify an item’s rights before opening or using it.',
    access: 'Free to watch',
    sourceUrl: 'https://help.archive.org/help/prelinger-archive/',
    sourceLabel: 'Prelinger archive and rights guidance',
    beforeWatching: 'Check the individual item’s Creative Commons license or credible rights statement. If rights are unclear, choose another title.',
  },
  {
    name: 'Tubi',
    url: 'https://tubitv.com',
    description: 'Free ad-supported films and shows; the catalog varies by location.',
    access: 'Ad-supported',
    sourceUrl: 'https://tubitv.com/welcome',
    sourceLabel: 'Tubi access and pricing information',
    beforeWatching: 'Check the title, availability and rating in the official app or website; no paid subscription is required for its free catalog.',
  },
  {
    name: 'Pluto TV',
    url: 'https://pluto.tv',
    description: 'Ad-supported live channels and on-demand films in supported locations.',
    access: 'Ad-supported',
    sourceUrl: 'https://pluto.tv/tv/',
    sourceLabel: 'Pluto TV service and access FAQ',
    beforeWatching: 'Choose on-demand if you need to start a full film at a particular time; live channels may already be partway through a program.',
  },
  {
    name: 'YouTube Free Movies',
    url: 'https://www.youtube.com/movies',
    description: 'Use the official Movies catalog to browse the free ad-supported collection where available; rentals and purchases are separate.',
    access: 'Ad-supported',
    sourceUrl: 'https://support.google.com/youtube/answer/16618963',
    sourceLabel: 'YouTube official free movies information',
    beforeWatching: 'Look for the free Primetime collection, not a random full-movie upload or rental listing.',
  },
  {
    name: 'Plex',
    url: 'https://www.plex.tv',
    description: 'Watch Plex’s ad-supported on-demand collection. Personal media, optional paid features and rentals are separate.',
    access: 'Free with account',
    sourceUrl: 'https://support.plex.tv/articles/frequently-asked-questions-vod/',
    sourceLabel: 'Plex free Movies & Shows FAQ',
    beforeWatching: 'Check whether a specific title is offered by Plex itself, included free and available where you live.',
  },
  {
    name: 'The Roku Channel',
    url: 'https://therokuchannel.roku.com/',
    description: 'Explore free ad-supported movies and shows where the service is available; premium content is separate.',
    access: 'Ad-supported',
    sourceUrl: 'https://support.roku.com/article/watch-free-movies-and-tv-shows',
    sourceLabel: 'Roku support: find free movies and shows',
    beforeWatching: 'When browsing on a Roku device, confirm which streaming service opens the title and whether it is actually free.',
  },
  {
    name: 'Xumo Play',
    url: 'https://play.xumo.com/',
    description: 'Watch free ad-supported channels and on-demand films in supported regions.',
    access: 'Ad-supported',
    sourceUrl: 'https://play.xumo.com/free-movies',
    sourceLabel: 'Xumo Play official free movies catalog',
    beforeWatching: 'Check whether the film is an on-demand title or a scheduled channel showing.',
  },
  {
    name: 'Sling Freestream',
    url: 'https://www.sling.com/freestream',
    description: 'Free live channels and on-demand entertainment; paid Sling packages are distinct.',
    access: 'Ad-supported',
    sourceUrl: 'https://home.sling.com/freestream',
    sourceLabel: 'Sling Freestream access information',
    beforeWatching: 'Stay in the Freestream offering; a paid package is not necessary to try the free selection.',
  },
  {
    name: 'Kanopy',
    url: 'https://www.kanopy.com/',
    description: 'Films and documentaries through participating libraries or institutions; eligibility and viewing limits vary.',
    access: 'Library card',
    sourceUrl: 'https://help.kanopy.com/en-us/4171.htm',
    sourceLabel: 'Kanopy public library setup guide',
    beforeWatching: 'Confirm membership on your library’s own site and check any ticket or viewing allowance before starting.',
  },
  {
    name: 'Hoopla',
    url: 'https://www.hoopladigital.com/',
    description: 'Borrow films and other digital media through participating libraries; borrowing limits and offerings vary.',
    access: 'Library card',
    sourceUrl: 'https://www.hoopladigital.com/movie',
    sourceLabel: 'Hoopla official movie information',
    beforeWatching: 'Confirm your library participates, then check the loan period and available borrows for the selected film.',
  },
];

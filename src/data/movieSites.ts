export type MovieSiteAccess = 'Free to watch' | 'Free with account' | 'Ad-supported' | 'Library card';

export type MovieSite = {
  name: string;
  url: string;
  description: string;
  access: MovieSiteAccess;
};

export const MOVIE_SITES: MovieSite[] = [
  {
    name: 'Internet Archive',
    url: 'https://archive.org/details/feature_films',
    description: 'A collection of classic films and documentaries. Check the rights statement for each item and your local copyright rules before streaming or downloading.',
    access: 'Free to watch',
  },
  {
    name: 'Tubi',
    url: 'https://tubitv.com',
    description: 'A broad catalog of Hollywood films, cult favorites and independent movies, all free with occasional ads.',
    access: 'Ad-supported',
  },
  {
    name: 'Pluto TV',
    url: 'https://pluto.tv',
    description: 'Free live movie channels grouped by genre, plus on-demand titles, with no sign-up needed to start watching.',
    access: 'Ad-supported',
  },
  {
    name: 'YouTube Free Movies',
    url: 'https://www.youtube.com/movies',
    description: 'Browse the official Movies catalog and look for free ad-supported titles. Rentals and purchases are separate; the free collection varies by country and title.',
    access: 'Ad-supported',
  },
  {
    name: 'Plex',
    url: 'https://www.plex.tv',
    description: 'Free movies and channels through the Plex app, which you can also use to organize your own media library.',
    access: 'Free with account',
  },
  {
    name: 'The Roku Channel',
    url: 'https://therokuchannel.roku.com/',
    description: 'Explore free ad-supported movies and shows where available. Some separately labeled premium content costs extra.',
    access: 'Ad-supported',
  },
  {
    name: 'Xumo Play',
    url: 'https://play.xumo.com/',
    description: 'Browse free ad-supported live channels and on-demand movies in supported regions.',
    access: 'Ad-supported',
  },
  {
    name: 'Sling Freestream',
    url: 'https://www.sling.com/freestream',
    description: 'Explore free live channels and on-demand entertainment. Paid Sling packages are separate.',
    access: 'Ad-supported',
  },
  {
    name: 'Kanopy',
    url: 'https://www.kanopy.com/',
    description: 'Watch films and documentaries through participating libraries or educational institutions. Eligibility and viewing limits vary.',
    access: 'Library card',
  },
  {
    name: 'Hoopla',
    url: 'https://www.hoopladigital.com/',
    description: 'Borrow movies and other digital media through participating libraries. A valid library account and borrowing limits may apply.',
    access: 'Library card',
  },
];

/* This module intentionally exports the navigation hook/helper alongside the Link component. */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

const NAVIGATE_EVENT = 'habari:navigate';

export interface CurrentLocation {
  pathname: string;
  search: string;
  hash: string;
}

const StaticLocation = createContext<CurrentLocation | null>(null);

export function StaticLocationProvider({ pathname, children }: { pathname: string; children: ReactNode }) {
  return <StaticLocation.Provider value={{ pathname, search: '', hash: '' }}>{children}</StaticLocation.Provider>;
}

function readLocation(): CurrentLocation {
  return { pathname: window.location.pathname, search: window.location.search, hash: window.location.hash };
}

export function useLocation(): CurrentLocation {
  const staticLocation = useContext(StaticLocation);
  const [location, setLocation] = useState<CurrentLocation>(() => staticLocation ?? readLocation());

  useEffect(() => {
    const update = () => setLocation(readLocation());
    window.addEventListener('popstate', update);
    window.addEventListener(NAVIGATE_EVENT, update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAVIGATE_EVENT, update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return staticLocation ?? location;
}

export function navigate(to: string, options:{scroll?:boolean;replace?:boolean}={}): void {
  const target = new URL(to, window.location.origin);
  const current = window.location.pathname + window.location.search;
  if (target.pathname + target.search === current) {
    if(options.scroll!==false)window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  if(options.replace)window.history.replaceState({}, '', target.pathname+target.search);
  else window.history.pushState({}, '', target.pathname + target.search);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  if(options.scroll!==false)window.scrollTo({ top: 0, behavior: 'instant' });
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  scroll?:boolean;
  children: ReactNode;
}

export function Link({ to, onClick, scroll, children, ...rest }: LinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    // Let the browser handle hash links so section navigation works across routes
    // and with keyboard, history, and direct-link navigation.
    const url=new URL(to,window.location.origin);
    if (url.hash || url.origin!==window.location.origin || rest.target && rest.target!=='_self' || rest.download!==undefined) return;
    event.preventDefault();
    navigate(to,{scroll});
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

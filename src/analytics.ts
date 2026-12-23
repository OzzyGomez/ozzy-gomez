import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    goatcounter?: { count: (vars: { path: string }) => void };
  }
}

/** Send one page view to GoatCounter, waiting for its script if needed. */
const countPage = (path: string) => {
  const send = () => window.goatcounter?.count({ path });
  if (window.goatcounter?.count) {
    send();
    return;
  }
  document
    .querySelector('script[data-goatcounter]')
    ?.addEventListener('load', send, { once: true });
};

/**
 * Counts a page view each time the route changes. The site uses # URLs
 * (/#/projects), which GoatCounter can't see on its own, so the path after
 * the # is sent instead. Only counts on the live site, not in development.
 */
export const usePageViews = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (import.meta.env.PROD) countPage(pathname);
  }, [pathname]);
};

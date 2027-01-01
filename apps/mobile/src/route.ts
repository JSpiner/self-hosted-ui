import { useEffect, useState } from 'react';

export type PageId = 'home' | 'classes' | 'bookings' | 'more' | 'pass';

export interface Route {
  page: PageId;
  /** `#/pass/done` */
  id?: string;
  /** `#/classes?day=2` */
  day?: string;
  /** `#/bookings?tab=past` */
  tab?: string;
}

const pageIds: PageId[] = ['home', 'classes', 'bookings', 'more', 'pass'];

// The route lives in the URL hash, so a reload, the back button and a shared link all work on a static host.
const read = (): Route => {
  const [path = '', query = ''] = window.location.hash.replace(/^#\/?/, '').split('?');
  const [first, id] = path.split('/');
  const page = pageIds.find((candidate) => candidate === first) ?? 'home';
  const params = new URLSearchParams(query);
  return { page, id: id || undefined, day: params.get('day') ?? undefined, tab: params.get('tab') ?? undefined };
};

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHashChange = () => {
      const next = read();
      setRoute((previous) => {
        // A new screen starts at its top. Picking a day or a tab keeps the place.
        if (previous.page !== next.page || previous.id !== next.id) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return route;
}

export const go = (hash: string) => {
  window.location.hash = hash;
};

/** Changes the address without adding a step to the history, for choices inside one screen. */
export const replace = (hash: string) => {
  window.location.replace(hash);
};

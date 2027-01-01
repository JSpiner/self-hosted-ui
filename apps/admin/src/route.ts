import { useEffect, useState } from 'react';

export type PageId = 'today' | 'orders' | 'subscriptions' | 'customers' | 'beans' | 'sales' | 'settings';

export interface Route {
  page: PageId;
  /** `#/orders/20431` */
  id?: string;
  /** `#/orders?tab=paid` */
  tab?: string;
}

const pageIds: PageId[] = ['today', 'orders', 'subscriptions', 'customers', 'beans', 'sales', 'settings'];

// The route lives in the URL hash, so a reload, the back button and a shared link all work on a static host.
const read = (): Route => {
  const [path = '', query = ''] = window.location.hash.replace(/^#\/?/, '').split('?');
  const [first, id] = path.split('/');
  const page = pageIds.find((candidate) => candidate === first) ?? 'today';
  const tab = new URLSearchParams(query).get('tab') ?? undefined;
  return { page, id: id || undefined, tab };
};

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHashChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return route;
}

export const go = (hash: string) => {
  window.location.hash = hash;
};

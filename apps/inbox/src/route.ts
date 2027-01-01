import { useEffect, useState } from 'react';

export interface Route {
  /** `#/c/3041`: the open conversation. Nothing is open at `#/`. */
  id?: string;
}

// The selection lives in the URL hash, so a reload, the back button and a shared link all work on a static host.
const read = (): Route => {
  const [first, id] = window.location.hash.replace(/^#\/?/, '').split('/');
  return first === 'c' && id ? { id } : {};
};

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHashChange = () => setRoute(read());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return route;
}

export const open = (id: string) => {
  window.location.hash = `#/c/${id}`;
};

/** Back to the list. Only the narrow layout shows a difference. */
export const close = () => {
  window.location.hash = '#/';
};

/** Opens a conversation without adding a history entry, for the one the screen picks by itself. */
export const replace = (id: string) => {
  window.location.replace(`#/c/${id}`);
};

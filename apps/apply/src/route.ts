import { useEffect, useState } from 'react';
import type { StepId } from './form';

/** `#/1` … `#/5` are the steps, `#/done` the result. Anything else is null and the app picks a step. */
export type Route = StepId | 'done' | null;

// The step lives in the URL hash, so a reload stays on the step and the back button goes to the one before.
const read = (): Route => {
  const path = window.location.hash.replace(/^#\/?/, '');
  if (path === 'done') return 'done';
  return /^[1-5]$/.test(path) ? (Number(path) as StepId) : null;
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

export const go = (route: Exclude<Route, null>) => {
  window.location.hash = `#/${route}`;
};

/** Corrects an address the visitor may not be on, without leaving it in the history. */
export const redirect = (route: Exclude<Route, null>) => {
  window.location.replace(`#/${route}`);
};

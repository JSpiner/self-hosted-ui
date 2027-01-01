import { useCallback, useEffect, useState } from 'react';
import { applicationNumber, type Draft, emptyDraft, type Result, type StepId } from './form';

const DRAFT_KEY = 'apply:draft:v1';
const RESULT_KEY = 'apply:result:v1';
const SAVE_DELAY = 400;

interface Saved {
  draft: Draft;
  /** The furthest step the applicant has opened. Steps up to it can be visited from the indicator. */
  reached: StepId;
  /** ISO time of the last save, or null when nothing was written yet. */
  savedAt: string | null;
}

const fresh: Saved = { draft: emptyDraft, reached: 1, savedAt: null };

// Storage can be full, blocked or hold something an older version wrote. The form still works without it.
const load = <T>(key: string): T | null => {
  try {
    const text = window.localStorage.getItem(key);
    return text ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
};

const store = (key: string, value: unknown) => {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing to do: the draft stays in memory for this visit.
  }
};

const loadSaved = (): Saved => {
  const saved = load<Partial<Saved>>(DRAFT_KEY);
  if (!saved || typeof saved.draft !== 'object' || saved.draft === null) return fresh;
  const reached = [1, 2, 3, 4, 5].includes(Number(saved.reached)) ? (Number(saved.reached) as StepId) : 1;
  // Fields added since the draft was saved get their defaults.
  return { draft: { ...emptyDraft, ...saved.draft }, reached, savedAt: saved.savedAt ?? null };
};

/**
 * The application being written and, after it is sent, its result.
 * In a real project `submit` posts the draft to your server; the rest can stay as it is.
 */
export function useDraft() {
  const [saved, setSaved] = useState(loadSaved);
  const [dirty, setDirty] = useState(false);
  const [result, setResult] = useState(() => load<Result>(RESULT_KEY));

  // Saved a moment after the last change, so typing does not write on every key.
  useEffect(() => {
    if (!dirty) return;
    const timer = window.setTimeout(() => {
      const savedAt = new Date().toISOString();
      store(DRAFT_KEY, { ...saved, savedAt });
      setSaved((current) => ({ ...current, savedAt }));
      setDirty(false);
    }, SAVE_DELAY);
    return () => window.clearTimeout(timer);
  }, [dirty, saved]);

  const set = useCallback((patch: Partial<Draft>) => {
    setSaved((current) => ({ ...current, draft: { ...current.draft, ...patch } }));
    setDirty(true);
  }, []);

  const reach = useCallback((step: StepId) => {
    setSaved((current) => (step > current.reached ? { ...current, reached: step } : current));
    setDirty(true);
  }, []);

  const reset = useCallback(() => {
    store(DRAFT_KEY, null);
    store(RESULT_KEY, null);
    setSaved(fresh);
    setResult(null);
    setDirty(false);
  }, []);

  /** Turns the draft into a received application and clears the draft. */
  const submit = useCallback(() => {
    const now = new Date();
    const next: Result = { number: applicationNumber(now), submittedAt: now.toISOString(), draft: saved.draft };
    store(RESULT_KEY, next);
    store(DRAFT_KEY, null);
    setResult(next);
    setSaved(fresh);
    setDirty(false);
  }, [saved.draft]);

  return {
    draft: saved.draft,
    reached: saved.reached,
    savedAt: saved.savedAt ? new Date(saved.savedAt) : null,
    result,
    set,
    reach,
    reset,
    submit,
  };
}

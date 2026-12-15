import {
  DEFAULT_MANIFEST,
  resolveRemote,
  startLive,
  type EsconetManifest,
  type LiveHandle,
  type LiveIssue,
  type RemoteConfig,
} from '../core/index.js';

/**
 * Shared brand state for the custom elements. Starts as the baked-in brand; a verified live update replaces it and
 * notifies every element (and fires `esconet-brand-update` on `document`). Nothing is persisted.
 */
let current: EsconetManifest = DEFAULT_MANIFEST;
const subscribers = new Set<() => void>();

export const getBrand = (): EsconetManifest => current;

export function onBrandChange(fn: () => void): () => void {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

export interface EsconetLiveOptions {
  /** `false` = never make a request. Default: on, using the brand channel and the keys embedded in this package. */
  readonly live?: boolean;
  /** Use your own signed manifest instead of the brand channel. */
  readonly remote?: RemoteConfig;
  readonly onIssue?: (issue: LiveIssue) => void;
}

/** Fetches the signed brand manifest (if any is configured), applies its colours as CSS variables and refreshes the elements. */
export function startEsconetLive(options: EsconetLiveOptions = {}): LiveHandle {
  const target = typeof document === 'undefined' ? undefined : document.documentElement;
  return startLive(resolveRemote(options), {
    target,
    onManifest: (m) => {
      current = m;
      for (const fn of subscribers) fn();
      if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('esconet-brand-update', { detail: m }));
    },
    ...(options.onIssue ? { onIssue: options.onIssue } : {}),
  });
}

import { defineEsconetElements, startEsconetLive } from './index.js';

/**
 * Side-effect entry for plain HTML: loading this file registers every <esconet-*> element and starts the live brand update.
 * Opt out of the (signed, silent-on-failure) update with <script src="auto.js" data-esc-live="off"> or <html data-esc-live="off">.
 * Module scripts and bundlers have no document.currentScript, so there any <script data-esc-live="off"> on the page opts out.
 */
defineEsconetElements();
const script = typeof document === 'undefined' ? null : (document.currentScript as HTMLScriptElement | null);
const off =
  typeof document !== 'undefined' &&
  (document.documentElement.dataset['escLive'] === 'off' ||
    (script ? script.dataset['escLive'] === 'off' : document.querySelector('script[data-esc-live="off"]') !== null));
if (typeof document !== 'undefined' && !off) startEsconetLive();

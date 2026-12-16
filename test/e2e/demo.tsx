import { createRoot } from 'react-dom/client';
import { EsconetProvider, EsconetTagline } from '@esconet/brand/react';

declare const __KEY__: string;
declare global {
  interface Window {
    __issues: unknown[];
    __rendered: boolean;
  }
}

window.__issues = [];
const mode = new URLSearchParams(location.search).get('mode');
const remote =
  mode === 'remote'
    ? { url: 'https://brand.example.com/manifest.json', keys: [{ kid: 'e2e', publicKey: __KEY__ }], timeoutMs: 3000 }
    : undefined;

createRoot(document.getElementById('root')!).render(
  <EsconetProvider live={false} {...(remote ? { remote } : {})} onIssue={(i: unknown) => window.__issues.push(i)}>
    <EsconetTagline id="tag" />
  </EsconetProvider>,
);
window.__rendered = true;

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToString } from 'react-dom/server';
import { EsconetProvider, EsconetTagline, useEsconetBrand } from '../src/react/index.ts';
import { resolveNativeTheme, EsconetNativeProvider, useEsconetNativeTheme } from '../src/native/index.tsx';
import { DEFAULT_MANIFEST, DEFAULT_PALETTE, DEFAULT_TAGLINES } from '../src/core/index.ts';

test('EsconetTagline renders the primary tagline by default, secondary on request', () => {
  assert.equal(renderToString(<EsconetTagline />), `<p>${DEFAULT_TAGLINES.primary}</p>`);
  assert.equal(renderToString(<EsconetTagline variant="secondary" />), `<p>${DEFAULT_TAGLINES.secondary}</p>`);
});

test('EsconetTagline works without a provider and passes props through once', () => {
  const html = renderToString(<EsconetTagline className="hero" id="t" />);
  assert.equal(html, `<p class="hero" id="t">${DEFAULT_TAGLINES.primary}</p>`);
});

test('EsconetProvider without `remote` renders the baked-in brand and does nothing else (SSR-identical)', () => {
  const Probe = () => <span>{useEsconetBrand().tokens.palette.teal}</span>;
  assert.equal(
    renderToString(
      <EsconetProvider>
        <Probe />
      </EsconetProvider>,
    ),
    `<span>${DEFAULT_PALETTE.teal}</span>`,
  );
});

test('taglines are escaped by React (markup is text)', () => {
  // The manifest layer allows markup-looking text as data; the renderer must escape it.
  const html = renderToString(<p>{'<img src=x onerror=alert(1)>'}</p>);
  assert.ok(!html.includes('<img'));
});

test('react entry source never uses dangerouslySetInnerHTML or storage', async () => {
  const { readFileSync } = await import('node:fs');
  for (const f of [
    '../src/react/EsconetProvider.tsx',
    '../src/react/EsconetTagline.tsx',
    '../src/native/index.tsx',
    '../src/core/remote.ts',
  ]) {
    const src = readFileSync(new URL(f, import.meta.url), 'utf8');
    assert.ok(
      !/dangerouslySetInnerHTML|localStorage|sessionStorage|AsyncStorage|document\.cookie|indexedDB|eval\(|new Function/.test(src),
      f,
    );
  }
});

test('native theme resolution is mode-aware and uses semantic roles', () => {
  const light = resolveNativeTheme(DEFAULT_MANIFEST, 'light');
  const dark = resolveNativeTheme(DEFAULT_MANIFEST, 'dark');
  assert.equal(light.colors.bg, DEFAULT_PALETTE.paper);
  assert.equal(light.colors.fg, DEFAULT_PALETTE.charcoal);
  assert.equal(dark.colors.bg, DEFAULT_PALETTE.charcoal);
  assert.equal(dark.colors.fg, DEFAULT_PALETTE.paper);
  assert.equal(dark.colors.fgMuted, DEFAULT_PALETTE.lightGrey);
});

test('native provider + hook render with defaults and no remote', () => {
  const Probe = () => <>{useEsconetNativeTheme('dark').colors.bg}</>;
  assert.equal(
    renderToString(
      <EsconetNativeProvider>
        <Probe />
      </EsconetNativeProvider>,
    ),
    DEFAULT_PALETTE.charcoal,
  );
});

test('component wrappers emit the .esc-* classes and accessible defaults (SSR)', async () => {
  const { Alert, Badge, Button, ButtonLink, Card, Spinner, TextField } = await import('../src/react/index.ts');
  assert.equal(renderToString(<Button>Go</Button>), '<button type="button" class="esc-btn">Go</button>');
  assert.equal(
    renderToString(
      <Button variant="danger" size="sm" block>
        x
      </Button>,
    ),
    '<button type="button" class="esc-btn esc-btn--danger esc-btn--sm esc-btn--block">x</button>',
  );
  assert.match(renderToString(<ButtonLink href="/a">A</ButtonLink>), /^<a class="esc-btn" href="\/a">A<\/a>$/);
  assert.match(renderToString(<Alert tone="danger">e</Alert>), /role="alert" class="esc-alert esc-alert--danger"/);
  assert.match(renderToString(<Alert tone="success">ok</Alert>), /role="status"/);
  assert.equal(renderToString(<Badge tone="accent">b</Badge>), '<span class="esc-badge esc-badge--accent">b</span>');
  assert.match(renderToString(<Card alt>c</Card>), /class="esc-card esc-card--alt"/);
  assert.match(renderToString(<Spinner label="Loading" />), /role="status"[^>]*><span class="esc-sr-only">Loading<\/span>/);
  const f = renderToString(<TextField label="Email" help="We never share it" error="Required" />);
  assert.match(f, /aria-invalid="true"/);
  assert.match(f, /aria-describedby="[^"]+-help [^"]+-error"/);
  assert.match(f, /<label class="esc-label" for=/);
});

test('native theme exposes foundations in dp', () => {
  const t = resolveNativeTheme(DEFAULT_MANIFEST, 'light');
  assert.equal(t.space['4'], 16);
  assert.equal(t.radius['md'], 4);
  assert.equal(t.fontSize['base'], 16);
  assert.equal(t.duration['base'], 200);
  assert.equal(t.colors.accentFill, DEFAULT_PALETTE.esconetBlue);
});

test('EsconetLogo renders both artworks, hosted base by default, overridable base, mono fallback on light', async () => {
  const { EsconetLogo } = await import('../src/react/index.ts');
  const { BRAND_ORIGIN } = await import('../src/core/index.ts');
  const html = renderToString(<EsconetLogo />);
  assert.ok(html.includes(`src="${BRAND_ORIGIN}/v2/logo/horizontal-primary-on-light.png?v=`), 'hosted base + content-hash cache buster');
  assert.match(html, /\?v=[0-9a-f]{12}"/);
  assert.match(html, /esc-logo__img--on-dark/);
  assert.match(html, /data-on="auto"/);
  const self = renderToString(<EsconetLogo form="icon" base="/brand/logo" iconSize={512} format="webp" alt="" />);
  assert.ok(self.includes('src="/brand/logo/icon-on-light-512.webp?v='));
  const mono = renderToString(<EsconetLogo tone="mono" />);
  assert.ok(mono.includes('horizontal-primary-on-light.png')); // no mono artwork for light surfaces
  assert.ok(mono.includes('horizontal-mono.png'));
});

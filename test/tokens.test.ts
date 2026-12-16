import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  ALLOWED_PAIRS,
  DEFAULT_PALETTE,
  DEFAULT_TAGLINES,
  FALLBACK_COLORS,
  FONTS,
  FORBIDDEN_PAIRS,
  PALETTE_KEYS,
  SEMANTIC,
  SEMANTIC_PAIRS,
  contrastRatio,
  isHex6,
  cssVarName,
} from '../src/core/index.ts';

// Golden values transcribed from "Esconet Brand Kit v1.0" (PDF). Changing the brand must be a deliberate edit here.
const BRAND_KIT_V1 = {
  charcoal: '#111827',
  esconetBlue: '#00529F',
  lightBlue: '#00AAED',
  teal: '#00BFA6',
  crimson: '#FF3B30',
  subtleYellow: '#F9C730',
  green: '#10B981',
  lightGrey: '#DDDADA',
  paper: '#F8F8F8',
} as const;

test('palette matches Brand Kit v1.0 exactly', () => {
  assert.deepEqual({ ...DEFAULT_PALETTE }, BRAND_KIT_V1);
  assert.equal(PALETTE_KEYS.length, 9);
});

test('taglines and fonts match Brand Kit v1.0', () => {
  assert.equal(DEFAULT_TAGLINES.primary, 'Expertise That Speaks Through Technology.');
  assert.equal(DEFAULT_TAGLINES.secondary, 'Precise in knowledge. Confident in communication. Credible in every claim.');
  assert.equal(FONTS.display.family, 'Manrope');
  assert.equal(FONTS.body.family, 'Inter');
  assert.equal(FONTS.mono.family, 'ui-monospace');
  for (const f of Object.values(FONTS)) assert.deepEqual([...f.weights], [400, 500, 600, 700]);
});

test('no palette token is pure black/white; fallbacks are kept separate', () => {
  for (const v of Object.values(DEFAULT_PALETTE)) {
    assert.ok(isHex6(v));
    assert.notEqual(v.toUpperCase(), '#000000');
    assert.notEqual(v.toUpperCase(), '#FFFFFF');
  }
  assert.deepEqual({ ...FALLBACK_COLORS }, { black: '#000000', white: '#FFFFFF' });
});

test('every ALLOWED pair meets its minimum contrast', () => {
  for (const p of ALLOWED_PAIRS) {
    const r = contrastRatio(DEFAULT_PALETTE[p.fg], DEFAULT_PALETTE[p.bg]);
    assert.ok(r >= p.min, `${p.fg} on ${p.bg}: ${r.toFixed(3)} < ${p.min}`);
  }
});

test('every FORBIDDEN pair really is below the threshold it claims', () => {
  for (const p of FORBIDDEN_PAIRS) {
    const r = contrastRatio(DEFAULT_PALETTE[p.fg], DEFAULT_PALETTE[p.bg]);
    assert.ok(r < p.min, `${p.fg} on ${p.bg} is ${r.toFixed(3)}, which is not below ${p.min}`);
  }
});

test('a pair is never both allowed and forbidden at the same purpose (min)', () => {
  for (const f of FORBIDDEN_PAIRS) {
    for (const a of ALLOWED_PAIRS) {
      if (a.fg === f.fg && a.bg === f.bg) assert.ok(a.min < f.min, `${a.fg}/${a.bg} allowed at ${a.min} but forbidden at ${f.min}`);
    }
  }
});

test('semantic roles hold in both modes', () => {
  assert.ok(SEMANTIC_PAIRS.length >= 10);
  for (const p of SEMANTIC_PAIRS) {
    const r = contrastRatio(DEFAULT_PALETTE[SEMANTIC[p.mode][p.fg]], DEFAULT_PALETTE[SEMANTIC[p.mode][p.bg]]);
    assert.ok(r >= p.min, `[${p.mode}] ${p.fg}/${p.bg}: ${r.toFixed(3)} < ${p.min}`);
  }
});

test('documented neutral matrix values (regression lock)', () => {
  const r = (a: keyof typeof DEFAULT_PALETTE, b: keyof typeof DEFAULT_PALETTE) => contrastRatio(DEFAULT_PALETTE[a], DEFAULT_PALETTE[b]);
  assert.ok(Math.abs(r('paper', 'charcoal') - 16.7) < 0.02);
  assert.ok(Math.abs(r('lightGrey', 'charcoal') - 12.77) < 0.02);
  assert.ok(Math.abs(r('lightGrey', 'paper') - 1.31) < 0.02);
  assert.ok(Math.abs(r('esconetBlue', 'paper') - 7.3) < 0.02);
  assert.ok(Math.abs(r('esconetBlue', 'charcoal') - 2.29) < 0.02);
});

test('no single grey can serve as 4.5:1 text on both paper and charcoal (ceiling proof)', () => {
  // Maximise the minimum ratio over every grey level: it tops out below 4.5.
  let best = 0;
  for (let v = 0; v <= 255; v++) {
    const g = `#${v.toString(16).padStart(2, '0').repeat(3)}`;
    best = Math.max(best, Math.min(contrastRatio(g, DEFAULT_PALETTE.paper), contrastRatio(g, DEFAULT_PALETTE.charcoal)));
  }
  assert.ok(best > 4 && best < 4.5, `best achievable ${best.toFixed(2)}`);
});

test('css variable names are kebab-case', () => {
  assert.equal(cssVarName('esconetBlue'), '--esc-esconet-blue');
  assert.equal(cssVarName('lightBlue'), '--esc-light-blue');
  assert.equal(cssVarName('teal'), '--esc-teal');
});

test('generated artefacts are in sync with the palette', () => {
  const css = readFileSync(new URL('../src/css/esconet.css', import.meta.url), 'utf8');
  for (const k of PALETTE_KEYS) assert.ok(css.includes(`${cssVarName(k)}: ${DEFAULT_PALETTE[k]};`), `${k} missing in css`);
  const preset = readFileSync(new URL('../src/tailwind/preset.cjs', import.meta.url), 'utf8');
  assert.ok(preset.includes('<alpha-value>'));
  assert.ok(!/fonts\.googleapis|https?:\/\//.test(css + preset), 'generated CSS/preset must contain no URLs');
});

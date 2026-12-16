import { hexToChannels } from '../../../src/core/contrast.ts';
import type { Ctx, Tokens } from '../types.ts';

export function emit(t: Tokens, { write, HEADER, kebab, cssStack, paletteKeys }: Ctx): void {
  const paletteVars = paletteKeys
    .map((k) => `  --esc-${kebab(k)}: ${t.palette[k]!.toUpperCase()};\n  --esc-${kebab(k)}-rgb: ${hexToChannels(t.palette[k]!)};`)
    .join('\n');
  const semVars = (mode: 'light' | 'dark', indent: string): string =>
    Object.entries(t.semantic[mode])
      .map(
        ([role, key]) =>
          `${indent}--esc-${kebab(role)}: var(--esc-${kebab(key)});\n${indent}--esc-${kebab(role)}-rgb: var(--esc-${kebab(key)}-rgb);`,
      )
      .join('\n');
  const fv = (prefix: string, g: Record<string, string>): string =>
    Object.entries(g)
      .map(([k, v]) => `  --esc-${prefix}-${k}: ${v};`)
      .join('\n');
  const F = t.foundations;
  const foundationVars = [
    fv('space', F.space),
    fv('radius', F.radius),
    fv('shadow', F.shadow),
    fv('duration', F.duration),
    fv('ease', F.easing),
    fv('font-size', F.fontSize),
    fv('line-height', F.lineHeight),
    fv('z', F.zIndex),
  ].join('\n');
  write(
    'src/css/esconet.css',
    `/* ${HEADER} */
:root {
${paletteVars}

  --esc-font-display: ${cssStack(t.fonts.display)};
  --esc-font-body: ${cssStack(t.fonts.body)};
  --esc-font-mono: ${cssStack(t.fonts.mono)};
  --esc-font-weight-regular: 400;
  --esc-font-weight-medium: 500;
  --esc-font-weight-semibold: 600;
  --esc-font-weight-bold: 700;

  /* Foundations */
${foundationVars}

  /* Semantic roles: light (default) */
${semVars('light', '  ')}
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
${semVars('dark', '    ')}
    color-scheme: dark;
  }
}

:root[data-theme='dark'] {
${semVars('dark', '  ')}
  color-scheme: dark;
}

/* Users who ask for more contrast get the strong border/text roles everywhere. */
@media (prefers-reduced-motion: reduce) {
  :root {
    --esc-duration-fast: 0ms;
    --esc-duration-base: 0ms;
    --esc-duration-slow: 0ms;
  }
}

@media (prefers-contrast: more) {
  :root {
    --esc-border-subtle: var(--esc-border-strong);
    --esc-border-subtle-rgb: var(--esc-border-strong-rgb);
    --esc-fg-muted: var(--esc-fg);
    --esc-fg-muted-rgb: var(--esc-fg-rgb);
  }
}
`,
  );
}

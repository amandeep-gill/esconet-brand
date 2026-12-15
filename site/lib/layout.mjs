import { html, raw } from './html.mjs';

export const NAV = [
  ['logo/', 'Logo'],
  ['colour/', 'Colour'],
  ['typography/', 'Typography'],
  ['foundations/', 'Foundations'],
  ['components/', 'Components'],
  ['examples/', 'Examples'],
  ['stacks/', 'Stacks'],
  ['downloads/', 'Downloads'],
];

/** Same markup as <EsconetLogo>: both artworks in the DOM, CSS shows the one for the active theme. */
export function logoMarkup(ctx, { form = 'horizontal', size = 'md', tone = 'primary', alt = 'Esconet', on = 'auto', eager = false } = {}) {
  const { resolveLogo, logoUrl } = ctx.data.core;
  const base = `${ctx.base}v2/logo/`;
  const img = (side) => {
    const v = resolveLogo(form, tone, side);
    const src = logoUrl(v, { base, version: ctx.data.core.DEFAULT_MANIFEST.assets.logo[v.id] });
    return html`<img
      class="esc-logo__img esc-logo__img--on-${side}"
      src="${src}"
      width="${v.width}"
      height="${v.height}"
      alt="${alt}"
      ${eager ? raw('') : raw('loading="lazy" ')}decoding="async"
    />`;
  };
  return html`<span class="esc-logo esc-logo--${form} esc-logo--${size}" data-on="${on}">${img('light')}${img('dark')}</span>`;
}

// GitHub Pages cannot send headers, so the policy travels in the page. The brand origin is allowed for the live manifest
// and its logos when the site is previewed elsewhere.
function csp(origin) {
  const host = new URL(origin).origin;
  return `default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data: ${host}; connect-src 'self' ${host}; object-src 'none'; base-uri 'self'; form-action 'self'`;
}

export function page(ctx, { path, title, description, body, wide = false, print = false }) {
  const { data, base } = ctx;
  ctx.capture?.push({ path, title, body });
  const fullTitle = path === '' ? `Esconet Brand: ${data.taglines.primary}` : `${title} · Esconet Brand`;
  const url = `${data.origin}/${path}`;
  const desc =
    description ?? `${data.taglines.primary} ${data.taglines.secondary} Official Esconet brand system: logo, colour, type, components.`;
  const link = (rel) => `${base}${rel}`;
  return html`<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${print ? '' : html`<meta http-equiv="Content-Security-Policy" content="${csp(data.origin)}">`}
<title>${fullTitle}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="${data.palette.paper}">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="${data.palette.charcoal}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${data.origin}/v2/logo/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${link('v2/logo/favicon.ico')}" sizes="48x48">
<link rel="icon" type="image/png" href="${link('v2/logo/favicon-32.png')}" sizes="32x32">
<link rel="apple-touch-icon" href="${link('v2/logo/apple-touch-icon.png')}">
<link rel="manifest" href="${link('site.webmanifest')}">
<link rel="stylesheet" href="${link('v2/css/fonts-fallback.css')}">
<link rel="stylesheet" href="${link('v2/css/fonts.css')}">
<link rel="stylesheet" href="${link('v2/css/all.css')}">
<link rel="stylesheet" href="${link('site.css')}">
${print ? '' : html`<script src="${link('theme.js')}"></script>`}
<script src="${link('v2/js/esconet.js')}" defer></script>
<script src="${link('site.js')}" defer></script>
</head>
<body${print ? raw(' class="print"') : ''}>
<a class="esc-skip-link" href="#main">Skip to content</a>
${
  print
    ? ''
    : html`<header class="esc-header site-header">
        <div class="esc-container site-header__inner">
          <a href="${link('')}" class="site-brand" aria-label="Esconet Brand home"
            >${logoMarkup(ctx, { eager: true })}<span class="esc-sr-only">Brand</span></a
          >
          <nav aria-label="Main">
            <ul class="esc-nav">
              ${NAV.map(([href, label]) => html`<li><a href="${link(href)}" ${path === href ? raw(' aria-current="page"') : ''}>${label}</a></li>`)}
            </ul>
          </nav>
          <esconet-theme-toggle label="Dark mode" appearance="icon"></esconet-theme-toggle>
        </div>
      </header>`
}
<main id="main"${wide ? raw(' class="site-wide"') : ''} tabindex="-1">${body}</main>
${
  print
    ? ''
    : html`<footer class="esc-footer">
        <div class="esc-container site-footer">
          <div>
            ${logoMarkup(ctx, { size: 'sm' })}
            <p class="esc-muted-on-alt">${data.taglines.secondary}</p>
          </div>
          <ul class="site-footer__links">
            <li><a href="${link('downloads/')}">Downloads</a></li>
            <li><a href="${link('changelog/')}">Changelog</a></li>
            <li><a href="${link('legal/')}">Brand licence &amp; trademarks</a></li>
            <li><a href="https://github.com/Esconet-Technologies/esconet-brand">Source on GitHub</a></li>
          </ul>
          <p class="site-footer__legal">
            Esconet is a trademark of Esconet Technologies Limited. Brand assets: all rights reserved, see the
            <a href="${link('legal/')}">brand licence</a>. Version ${data.kit}.
          </p>
        </div>
      </footer>`
}
</body>
</html>
`;
}

export const section = (id, heading, intro, body) =>
  html`<section class="esc-section site-section" aria-labelledby="${id}">
    <div class="esc-container">
      <h2 id="${id}">${heading}</h2>
      ${intro ? html`<p class="site-lede">${intro}</p>` : ''} ${body}
    </div>
  </section>`;

export const pageHead = (eyebrow, title, lede) =>
  html`<section class="esc-section site-page-head">
    <div class="esc-container">
      <p class="esc-eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      ${lede ? html`<p class="site-lede">${lede}</p>` : ''}
    </div>
  </section>`;

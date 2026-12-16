'use strict';
/* GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`). */

// `rgb(var(--x-rgb) / <alpha-value>)` keeps Tailwind opacity modifiers (bg-esc-teal/50)
// working while the values stay overridable through CSS variables.
const rgb = (name) => `rgb(var(--esc-${name}-rgb) / <alpha-value>)`;

const brandColors = {
  transparent: 'transparent',
  current: 'currentColor',
  inherit: 'inherit',
  black: rgb('charcoal'),
  white: rgb('paper'),
  gray: { DEFAULT: rgb('light-grey') },
  esc: {
    'charcoal': rgb('charcoal'),
    'esconet-blue': rgb('esconet-blue'),
    'light-blue': rgb('light-blue'),
    'teal': rgb('teal'),
    'subtle-yellow': rgb('subtle-yellow'),
    'light-grey': rgb('light-grey'),
    'paper': rgb('paper'),
    'crimson': rgb('crimson'),
    'green': rgb('green'),
    'bg': rgb('bg'),
    'fg': rgb('fg'),
    'fg-strong': rgb('fg-strong'),
    'fg-muted': rgb('fg-muted'),
    'bg-alt': rgb('bg-alt'),
    'fg-on-alt': rgb('fg-on-alt'),
    'accent': rgb('accent'),
    'border-strong': rgb('border-strong'),
    'border-subtle': rgb('border-subtle'),
    'accent-fill': rgb('accent-fill'),
    'on-accent-fill': rgb('on-accent-fill'),
    'accent-fill-hover': rgb('accent-fill-hover'),
    'indicator': rgb('indicator'),
    'danger': rgb('danger'),
    'warning': rgb('warning'),
    'success': rgb('success'),
    'on-status': rgb('on-status'),
  },
};

const fontFamily = {
  display: ["\"Manrope\"","\"Manrope Fallback\"","\"Helvetica Neue\"","\"Arial\"","system-ui","sans-serif"],
  body: ["\"Inter\"","\"Inter Fallback\"","system-ui","-apple-system","\"Segoe UI\"","\"Roboto\"","\"Helvetica Neue\"","\"Arial\"","\"Noto Sans Devanagari\"","\"Nirmala UI\"","\"Kohinoor Devanagari\"","sans-serif"],
  mono: ["ui-monospace","\"ui-monospace Fallback\"","\"SF Mono\"","\"Menlo\"","\"Cascadia Mono\"","\"Liberation Mono\"","\"Consolas\"","\"Courier New\"","monospace"],
};

/**
 * @param {{ extend?: boolean }} [options]
 * Default (strict): REPLACES Tailwind's colour palette so only brand colours exist.
 * `extend: true`: adds brand colours alongside Tailwind's defaults.
 */
const foundations = {
  borderRadius: {"none":"var(--esc-radius-none)","sm":"var(--esc-radius-sm)","md":"var(--esc-radius-md)","lg":"var(--esc-radius-lg)","xl":"var(--esc-radius-xl)","full":"var(--esc-radius-full)"},
  boxShadow: {"sm":"var(--esc-shadow-1)","md":"var(--esc-shadow-2)","lg":"var(--esc-shadow-3)"},
  fontSize: {"xs":"var(--esc-font-size-xs)","sm":"var(--esc-font-size-sm)","base":"var(--esc-font-size-base)","lg":"var(--esc-font-size-lg)","xl":"var(--esc-font-size-xl)","2xl":"var(--esc-font-size-2xl)","3xl":"var(--esc-font-size-3xl)","4xl":"var(--esc-font-size-4xl)","5xl":"var(--esc-font-size-5xl)","6xl":"var(--esc-font-size-6xl)"},
  transitionDuration: {"instant":"var(--esc-duration-instant)","fast":"var(--esc-duration-fast)","base":"var(--esc-duration-base)","slow":"var(--esc-duration-slow)"},
  transitionTimingFunction: {"standard":"var(--esc-ease-standard)","enter":"var(--esc-ease-enter)","exit":"var(--esc-ease-exit)"},
  zIndex: {"base":"var(--esc-z-base)","dropdown":"var(--esc-z-dropdown)","sticky":"var(--esc-z-sticky)","overlay":"var(--esc-z-overlay)","modal":"var(--esc-z-modal)","toast":"var(--esc-z-toast)","tooltip":"var(--esc-z-tooltip)"},
  // CSS variables cannot be used inside @media, so breakpoints are literal values.
  screens: {"sm":"40rem","md":"48rem","lg":"64rem","xl":"80rem","2xl":"96rem"},
};

function createPreset(options = {}) {
  if (options.extend === true) {
    return { theme: { extend: { colors: brandColors, fontFamily, ...foundations } } };
  }
  return { theme: { colors: brandColors, ...foundations, extend: { fontFamily } } };
}

const preset = createPreset();
Object.defineProperty(preset, 'createPreset', { value: createPreset, enumerable: false });
module.exports = preset;

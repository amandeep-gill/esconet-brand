/* GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`). */

export const BRAND_SOURCE = "Esconet Brand Guidelines (deck, 2026-12)";
export const BRAND_REVISION = 1;
export const BRAND_ISSUED_AT = "2026-12-14T00:00:00Z";

export const PALETTE_KEYS = ['charcoal', 'esconetBlue', 'lightBlue', 'teal', 'subtleYellow', 'lightGrey', 'paper', 'crimson', 'green'] as const;
export type PaletteKey = (typeof PALETTE_KEYS)[number];

export const DEFAULT_PALETTE: Readonly<Record<PaletteKey, string>> = Object.freeze({
  charcoal: '#111827',
  esconetBlue: '#00529F',
  lightBlue: '#00AAED',
  teal: '#00BFA6',
  subtleYellow: '#F9C730',
  lightGrey: '#DDDADA',
  paper: '#F8F8F8',
  crimson: '#FF3B30',
  green: '#10B981',
});

export const DEFAULT_TAGLINES = Object.freeze({
  primary: "Expertise That Speaks Through Technology.",
  secondary: "Precise in knowledge. Confident in communication. Credible in every claim.",
});
export type TaglineKey = keyof typeof DEFAULT_TAGLINES;

/**
 * Brand Kit v1.0: pure black/white are acceptable ONLY where the defined shades
 * are technically unusable (print, email, forced-colors) or as a fallback.
 * They are never palette or manifest tokens.
 */
export const FALLBACK_COLORS = Object.freeze({ black: "#000000", white: "#FFFFFF" });

export const FONTS = {
  display: {
    family: "Manrope",
    role: "Titles, headings and key statements",
    weights: [400,500,600,700],
    stack: ["\"Manrope\"","\"Manrope Fallback\"","\"Helvetica Neue\"","\"Arial\"","system-ui","sans-serif"],
  },
  body: {
    family: "Inter",
    role: "Subtitles, paragraphs and body copy",
    weights: [400,500,600,700],
    stack: ["\"Inter\"","\"Inter Fallback\"","system-ui","-apple-system","\"Segoe UI\"","\"Roboto\"","\"Helvetica Neue\"","\"Arial\"","\"Noto Sans Devanagari\"","\"Nirmala UI\"","\"Kohinoor Devanagari\"","sans-serif"],
  },
  mono: {
    family: "ui-monospace",
    role: "Code and data (system monospace stack, no shipped font)",
    weights: [400,500,600,700],
    stack: ["ui-monospace","\"ui-monospace Fallback\"","\"SF Mono\"","\"Menlo\"","\"Cascadia Mono\"","\"Liberation Mono\"","\"Consolas\"","\"Courier New\"","monospace"],
  },
} as const;
export type FontRole = keyof typeof FONTS;

export type SemanticRole = 'bg' | 'fg' | 'fgStrong' | 'fgMuted' | 'bgAlt' | 'fgOnAlt' | 'accent' | 'borderStrong' | 'borderSubtle' | 'accentFill' | 'onAccentFill' | 'accentFillHover' | 'indicator' | 'danger' | 'warning' | 'success' | 'onStatus';
export type ThemeMode = 'light' | 'dark';
export const SEMANTIC: Readonly<Record<ThemeMode, Readonly<Record<SemanticRole, PaletteKey>>>> = {
  light: {
    bg: 'paper',
    fg: 'charcoal',
    fgStrong: 'charcoal',
    fgMuted: 'charcoal',
    bgAlt: 'paper',
    fgOnAlt: 'charcoal',
    accent: 'esconetBlue',
    borderStrong: 'charcoal',
    borderSubtle: 'lightGrey',
    accentFill: 'esconetBlue',
    onAccentFill: 'paper',
    accentFillHover: 'charcoal',
    indicator: 'esconetBlue',
    danger: 'crimson',
    warning: 'subtleYellow',
    success: 'green',
    onStatus: 'charcoal',
  },
  dark: {
    bg: 'charcoal',
    fg: 'paper',
    fgStrong: 'paper',
    fgMuted: 'lightGrey',
    bgAlt: 'charcoal',
    fgOnAlt: 'paper',
    accent: 'lightBlue',
    borderStrong: 'lightGrey',
    borderSubtle: 'lightGrey',
    accentFill: 'lightBlue',
    onAccentFill: 'charcoal',
    accentFillHover: 'teal',
    indicator: 'lightBlue',
    danger: 'crimson',
    warning: 'subtleYellow',
    success: 'green',
    onStatus: 'charcoal',
  },
};

export interface ColorPair {
  readonly fg: PaletteKey;
  readonly bg: PaletteKey;
  /** Minimum WCAG contrast ratio: 4.5 for text, 3 for non-text UI. */
  readonly min: number;
  readonly use: string;
}
export interface ForbiddenPair {
  readonly fg: PaletteKey;
  readonly bg: PaletteKey;
  readonly min: number;
  readonly reason: string;
}
export interface SemanticPair {
  readonly mode: ThemeMode;
  readonly fg: SemanticRole;
  readonly bg: SemanticRole;
  readonly min: number;
}

/** Palette pairs the brand permits, each with the minimum ratio it must keep. */
export const ALLOWED_PAIRS: readonly ColorPair[] = [
  { fg: 'charcoal', bg: 'paper', min: 4.5, use: "Primary text, light mode" },
  { fg: 'charcoal', bg: 'lightGrey', min: 4.5, use: "Text on secondary light background" },
  { fg: 'paper', bg: 'charcoal', min: 4.5, use: "Primary text, dark mode" },
  { fg: 'lightGrey', bg: 'charcoal', min: 4.5, use: "Alternative light text / muted text, dark mode" },
  { fg: 'charcoal', bg: 'teal', min: 4.5, use: "Text on teal fill (CTA)" },
  { fg: 'charcoal', bg: 'lightBlue', min: 4.5, use: "Text on light-blue fill (CTA)" },
  { fg: 'charcoal', bg: 'crimson', min: 4.5, use: "Text on crimson fill (error/destructive)" },
  { fg: 'charcoal', bg: 'subtleYellow', min: 4.5, use: "Text on subtleYellow fill (warning)" },
  { fg: 'charcoal', bg: 'green', min: 4.5, use: "Text on green fill (success)" },
  { fg: 'paper', bg: 'esconetBlue', min: 4.5, use: "Text on Esconet Blue fill (CTA)" },
  { fg: 'esconetBlue', bg: 'paper', min: 4.5, use: "Links / accent text, light mode" },
  { fg: 'teal', bg: 'charcoal', min: 4.5, use: "Accent text, dark mode" },
  { fg: 'lightBlue', bg: 'charcoal', min: 4.5, use: "Accent text, dark mode" },
  { fg: 'crimson', bg: 'charcoal', min: 4.5, use: "Error text, dark mode" },
  { fg: 'subtleYellow', bg: 'charcoal', min: 4.5, use: "Warning text, dark mode" },
  { fg: 'green', bg: 'charcoal', min: 4.5, use: "Success text, dark mode" },
  { fg: 'esconetBlue', bg: 'paper', min: 3, use: "Non-text UI, light mode" },
  { fg: 'crimson', bg: 'paper', min: 3, use: "Non-text UI (error outline), light mode" },
  { fg: 'lightGrey', bg: 'charcoal', min: 3, use: "Non-text UI (borders), dark mode" },
];

/** Palette pairs that must never be used (for the stated purpose). */
export const FORBIDDEN_PAIRS: readonly ForbiddenPair[] = [
  { fg: 'teal', bg: 'paper', min: 3, reason: "2.20:1, below the 3:1 minimum." },
  { fg: 'esconetBlue', bg: 'charcoal', min: 3, reason: "2.29:1, below the 3:1 minimum." },
  { fg: 'lightGrey', bg: 'paper', min: 4.5, reason: "1.31:1, below the 4.5:1 minimum." },
  { fg: 'paper', bg: 'lightGrey', min: 4.5, reason: "1.31:1, below the 4.5:1 minimum." },
  { fg: 'lightBlue', bg: 'paper', min: 3, reason: "2.48:1, below the 3:1 minimum." },
  { fg: 'crimson', bg: 'paper', min: 4.5, reason: "3.34:1, below the 4.5:1 minimum." },
  { fg: 'subtleYellow', bg: 'paper', min: 3, reason: "1.49:1, below the 3:1 minimum." },
  { fg: 'green', bg: 'paper', min: 3, reason: "2.39:1, below the 3:1 minimum." },
  { fg: 'paper', bg: 'teal', min: 4.5, reason: "2.20:1, below the 4.5:1 minimum." },
  { fg: 'paper', bg: 'lightBlue', min: 4.5, reason: "2.48:1, below the 4.5:1 minimum." },
  { fg: 'paper', bg: 'crimson', min: 4.5, reason: "3.34:1, below the 4.5:1 minimum." },
  { fg: 'paper', bg: 'subtleYellow', min: 4.5, reason: "1.49:1, below the 4.5:1 minimum." },
  { fg: 'paper', bg: 'green', min: 4.5, reason: "2.39:1, below the 4.5:1 minimum." },
];

/** Semantic role pairs that must hold in each theme mode. */
export const SEMANTIC_PAIRS: readonly SemanticPair[] = [
  { mode: 'light', fg: 'fg', bg: 'bg', min: 4.5 },
  { mode: 'light', fg: 'fgStrong', bg: 'bg', min: 4.5 },
  { mode: 'light', fg: 'fgMuted', bg: 'bg', min: 4.5 },
  { mode: 'light', fg: 'fgOnAlt', bg: 'bgAlt', min: 4.5 },
  { mode: 'light', fg: 'accent', bg: 'bg', min: 4.5 },
  { mode: 'light', fg: 'borderStrong', bg: 'bg', min: 3 },
  { mode: 'dark', fg: 'fg', bg: 'bg', min: 4.5 },
  { mode: 'dark', fg: 'fgStrong', bg: 'bg', min: 4.5 },
  { mode: 'dark', fg: 'fgMuted', bg: 'bg', min: 4.5 },
  { mode: 'dark', fg: 'fg', bg: 'bgAlt', min: 4.5 },
  { mode: 'dark', fg: 'fgMuted', bg: 'bgAlt', min: 4.5 },
  { mode: 'dark', fg: 'fgOnAlt', bg: 'bgAlt', min: 4.5 },
  { mode: 'dark', fg: 'accent', bg: 'bg', min: 4.5 },
  { mode: 'dark', fg: 'accent', bg: 'bgAlt', min: 4.5 },
  { mode: 'dark', fg: 'borderStrong', bg: 'bg', min: 3 },
  { mode: 'dark', fg: 'borderStrong', bg: 'bgAlt', min: 3 },
  { mode: 'light', fg: 'onAccentFill', bg: 'accentFill', min: 4.5 },
  { mode: 'light', fg: 'onStatus', bg: 'danger', min: 4.5 },
  { mode: 'light', fg: 'onStatus', bg: 'warning', min: 4.5 },
  { mode: 'light', fg: 'onStatus', bg: 'success', min: 4.5 },
  { mode: 'dark', fg: 'onAccentFill', bg: 'accentFill', min: 4.5 },
  { mode: 'dark', fg: 'onStatus', bg: 'danger', min: 4.5 },
  { mode: 'dark', fg: 'onStatus', bg: 'warning', min: 4.5 },
  { mode: 'dark', fg: 'onStatus', bg: 'success', min: 4.5 },
  { mode: 'light', fg: 'onAccentFill', bg: 'accentFillHover', min: 4.5 },
  { mode: 'light', fg: 'indicator', bg: 'bg', min: 3 },
  { mode: 'dark', fg: 'onAccentFill', bg: 'accentFillHover', min: 4.5 },
  { mode: 'dark', fg: 'indicator', bg: 'bg', min: 3 },
];

/** Foundation scales as final CSS values (approved by Esconet; see docs/FOUNDATIONS-PROPOSAL.md). Shadows reference palette variables. */
export const FOUNDATIONS = {
  "space": {
    "0": "0",
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "8": "2rem",
    "10": "2.5rem",
    "12": "3rem",
    "16": "4rem",
    "20": "5rem",
    "24": "6rem",
    "0-5": "0.125rem"
  },
  "radius": {
    "none": "0",
    "sm": "0.125rem",
    "md": "0.25rem",
    "lg": "0.5rem",
    "xl": "0.75rem",
    "full": "9999px"
  },
  "shadow": {
    "1": "0 1px 2px 0 rgb(var(--esc-charcoal-rgb) / 0.12)",
    "2": "0 2px 6px 0 rgb(var(--esc-charcoal-rgb) / 0.14), 0 1px 2px 0 rgb(var(--esc-charcoal-rgb) / 0.1)",
    "3": "0 8px 24px 0 rgb(var(--esc-charcoal-rgb) / 0.18), 0 2px 6px 0 rgb(var(--esc-charcoal-rgb) / 0.12)"
  },
  "duration": {
    "instant": "0ms",
    "fast": "120ms",
    "base": "200ms",
    "slow": "320ms"
  },
  "easing": {
    "standard": "cubic-bezier(0.2, 0, 0, 1)",
    "enter": "cubic-bezier(0, 0, 0, 1)",
    "exit": "cubic-bezier(0.3, 0, 1, 1)"
  },
  "fontSize": {
    "xs": "0.75rem",
    "sm": "0.875rem",
    "base": "1rem",
    "lg": "1.125rem",
    "xl": "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem"
  },
  "lineHeight": {
    "tight": "1.2",
    "snug": "1.35",
    "normal": "1.5",
    "relaxed": "1.7"
  },
  "breakpoint": {
    "sm": "40rem",
    "md": "48rem",
    "lg": "64rem",
    "xl": "80rem",
    "2xl": "96rem"
  },
  "zIndex": {
    "base": "0",
    "dropdown": "1000",
    "sticky": "1100",
    "overlay": "1200",
    "modal": "1300",
    "toast": "1400",
    "tooltip": "1500"
  }
} as const;

export const cssVarName = (key: string): string => `--esc-${key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`;

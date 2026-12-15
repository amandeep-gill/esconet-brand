/* GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`). */

/** Where the evergreen hosted channel lives. Apps may self-host instead and pass their own base. */
export const BRAND_ORIGIN = "https://esconet-technologies.github.io/esconet-brand";
export const BRAND_DESCRIPTOR = "enterprise technology solutions";
export const DEFAULT_LOGO_BASE = `${BRAND_ORIGIN}/v2/logo/`;

export type LogoForm = 'icon' | 'centered' | 'horizontal';
export type LogoTone = 'primary' | 'mono';
export type LogoBackground = 'light' | 'dark';
export type LogoFormat = 'png' | 'webp';
export const ICON_SIZES = [64, 128, 256, 512, 1024] as const;
export type IconSize = (typeof ICON_SIZES)[number];

export interface LogoVariant {
  /** Stable file stem; never renamed within a major version. */
  readonly id: string;
  readonly form: LogoForm;
  readonly tone: LogoTone;
  /** The surface this artwork is designed for. */
  readonly background: LogoBackground;
  /** Icons are opaque tiles; wordmarks are transparent. */
  readonly opaque: boolean;
  /** SHA-256 (hex) of the master artwork; used to cache-bust and to detect logo updates. */
  readonly sha256: string;
  /** Rendered (trimmed) artwork size in px. */
  readonly width: number;
  readonly height: number;
}

export const LOGO_VARIANTS: readonly LogoVariant[] = [
  { id: 'centered-primary-on-light', form: 'centered', tone: 'primary', background: 'light', opaque: false, sha256: 'fcee63f88f14e185db8298e5b911eedc42eff377950cfd96a5988254dfa826c0', width: 320, height: 320 },
  { id: 'centered-primary-on-dark', form: 'centered', tone: 'primary', background: 'dark', opaque: false, sha256: 'bea7145617295b1c3dc86a53e4c691e99c7a387452792d02280e1884a775ab60', width: 320, height: 320 },
  { id: 'centered-mono', form: 'centered', tone: 'mono', background: 'dark', opaque: false, sha256: '688af77923a9be70b6b6fd340aac684aab573adb2b3f0991f8c504690759903c', width: 320, height: 320 },
  { id: 'horizontal-primary-on-light', form: 'horizontal', tone: 'primary', background: 'light', opaque: false, sha256: 'd7f3c17e86d9396404a2ed609ae6fd4ef47ac2bf0cb6dd2a6ab29ec8aef9b2e6', width: 454, height: 112 },
  { id: 'horizontal-primary-on-dark', form: 'horizontal', tone: 'primary', background: 'dark', opaque: false, sha256: 'd2bc879694d53af7d92daa5a31dbb515dfe6e8f60b17cbe487b958ac6897d684', width: 484, height: 120 },
  { id: 'horizontal-mono', form: 'horizontal', tone: 'mono', background: 'dark', opaque: false, sha256: '9288e9bb52ec6d66ae4db296d86c05d1c549ef4acc4efce007da8842b7035bc1', width: 454, height: 112 },
  { id: 'icon-on-light', form: 'icon', tone: 'primary', background: 'light', opaque: false, sha256: 'b60c0b21d776b537ec6fe7dc9dde73798d820cd4a9faf05b0e6387d9d1159bbd', width: 283, height: 283 },
  { id: 'icon-on-dark', form: 'icon', tone: 'primary', background: 'dark', opaque: true, sha256: '0be8521feaa589a1022b2ed99c3a8ea4aca19393fededff9f7e964bbb97eaf84', width: 500, height: 500 },
];

/**
 * Picks the artwork for a form + tone on a given surface. The Brand Kit supplies mono artwork only for dark
 * surfaces, so mono on a light surface falls back to the primary (full colour) artwork rather than an invisible logo.
 */
export function resolveLogo(form: LogoForm, tone: LogoTone, background: LogoBackground): LogoVariant {
  const pick = (tn: LogoTone, bg: LogoBackground): LogoVariant | undefined =>
    LOGO_VARIANTS.find((v) => v.form === form && v.tone === tn && (v.tone === 'mono' || v.background === bg));
  const found = (tone === 'mono' && background === 'dark' ? pick('mono', 'dark') : undefined) ?? pick('primary', background);
  if (!found) throw new Error(`No logo for ${form}/${tone}/${background}`);
  return found;
}

/** Published file URL. Icons are published at several sizes; wordmarks at their native (trimmed) size. */
export function logoUrl(variant: LogoVariant, options: { base?: string; format?: LogoFormat; size?: IconSize; version?: string } = {}): string {
  const base = (options.base ?? DEFAULT_LOGO_BASE).replace(/\/?$/, '/');
  const suffix = variant.form === 'icon' ? `-${options.size ?? 256}` : '';
  const v = options.version ? `?v=${options.version.slice(0, 12)}` : '';
  return `${base}${variant.id}${suffix}.${options.format ?? 'png'}${v}`;
}

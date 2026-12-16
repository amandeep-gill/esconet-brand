# Foundations and components (1.0, approved)

**Status: approved by the Esconet brand owner on 2026-12-16** (palette, Charcoal #111827, paper #F8F8F8, foundations, dark mode, status colours, and the logo rules below). The Esconet brand deck (`Esconet Brand Guid.pptx`) defines the palette, the two typefaces, the type roles, the voice and the logo artwork. It does not define spacing, radius, elevation, motion, breakpoints, z-index, dark mode, status colours, component behaviour or logo clear space. Those values are carried over from the system this repository was forked from (HexaData Brand 2.1.9) so that the generator, the components and the tests keep working. The token files in `brand/tokens/` are tagged `"status": "approved"`.

Nothing here changes a value the deck defines (palette, fonts, taglines, the rule that pure black and white are never tokens).

| Area           | Approved value                                                                                                                                    | Why                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Spacing        | 4px base: 0, 0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24 (x 0.25rem)                                                                             | Identical to Tailwind's default, so utilities and variables agree                                           |
| Radius         | none 0, sm 2px, md 4px, lg 8px, xl 12px, full                                                                                                     | Precise, engineered feel; circles only where geometry needs them                                            |
| Elevation      | 3 levels                                                                                                                                          | On dark surfaces separate with a border, shadow is a bonus                                                  |
| Motion         | 120 / 200 / 320 ms; 3 easings; zero under `prefers-reduced-motion`                                                                                | Accessibility                                                                                               |
| Type scale     | 0.75 to 3.75 rem (10 steps); line heights 1.2 / 1.35 / 1.5 / 1.7; headings fluid. Manrope for headings, Inter for body, system monospace for code | The deck gives 11 roles in points (H1 36-40 pt down to Footnote 8-9 pt); mapping them to this scale is open |
| Breakpoints    | 40 / 48 / 64 / 80 / 96 rem                                                                                                                        | Standard                                                                                                    |
| z-index        | base 0, dropdown 1000 ... tooltip 1500                                                                                                            | Avoids z-index wars across apps                                                                             |
| Semantic roles | `accentFill`, `onAccentFill`, `danger`, `warning`, `success`, `onStatus`                                                                          | Lets components stay inside the allowed contrast pairs in both themes                                       |
| Dark mode      | Charcoal background, Paper text, Light Blue accent                                                                                                | The deck defines no dark mode; derived only from deck colours                                               |
| Status colours | `danger` crimson #ff3b30 and `success` green #10b981; `warning` is Subtle Yellow                                                                  | The deck has no status colours; the owner approved these two on 2026-12-16                                  |

## Logo

- **Three official files, five placeholders still open.** Only the official files are approved; the five placeholders stay marked until Esconet supplies the artwork. Official: horizontal on light, horizontal on dark (white wordmark) and the icon (300 px, transparent), all as supplied by the owner on 2026-12-14 and identical to the deck. Placeholders (grey tiles reading "PLACEHOLDER"): centred on light, centred on dark, centred mono, horizontal mono and icon on dark. Replace a file, keep its id, run `npm run logo:measure`.
- **Raster only.** The wordmarks are 500 px and the icon 300 px, which is soft on large displays. Vector masters will follow in a later visual update and change nothing else.
- **Clear space, minimum size and misuse rules are approved** (`brand/logo/logo.json`, `rules`): clear space of about the height of the lowercase "e" (about 0.2 x logo height); minimum widths 24 px icon, 96 px centred, 120 px horizontal.
- **Tri-Point Spark motif.** The owner wants it shipped as an SVG asset with usage rules; it is not in the repository until the vector is supplied.
- **Default image source is the hosted channel** (`<origin>/v2/logo/`). The origin in `brand/content.json` is `https://amandeep-gill.github.io/esconet-brand`; change it if Esconet moves the hosting.

## Rules the components follow (from the palette and `brand/contrast.json`)

- Light Blue, Teal, Subtle Yellow, crimson and green fills carry **Charcoal** text. Only **Esconet Blue** takes Paper text (the light-mode primary button). In dark mode the primary fill is Light Blue with Charcoal text.
- Light Blue, Teal and Subtle Yellow are **never text on light surfaces** (about 2.6, 2.3 and 1.6 to 1 on white). They are fills, graphics and accents only.
- Status alerts and badges are **solid fills**, because status colours fail 3:1 as text or thin outlines on light surfaces.
- Light-mode links and accents use Esconet Blue; dark-mode ones use Light Blue.
- Hover and current states use palette colours only: the `accentFillHover` role (Charcoal in light, Teal in dark) and the `indicator` role (Esconet Blue in light, Light Blue in dark). No new shades are introduced.
- Disabled controls use reduced opacity (WCAG-exempt); this is the only place a blended shade can appear.

## Not done / deliberately open

- **A muted text grey and on-light variants of the accent colours** (`docs/AMENDMENT-REQUEST.md`) are not implemented: they would be new brand colours. In light mode muted text is Charcoal.
- **Tints.** The deck shows 100/80/60/40/20% tints of each colour. They are not tokens yet, and no component uses them.
- **The deck's #1F4E79.** The deck gives Esconet Blue as #00529F on the palette slide and #1F4E79 on the assets slide. The repository uses #00529F (it matches the logo's dark dot); the owner should confirm and correct the deck.
- **Tooltip** is not included: an accessible tooltip needs script behaviour; it will ship with the web components.
- Primary button hover uses the palette colours above (text stays on the allowed pairs). Pressed uses a 1px offset.

## How it is verified

- `test/css-rules.test.ts`: hand-written CSS uses only `--esc-*` variables, no raw colours, and every background/text pair in one rule passes 4.5:1 in **both** themes.
- `test/e2e/run.mjs`: a component gallery is rendered in real Chromium in light and dark; every text element's computed contrast must be at least 4.5:1.
- `test/contract.test.ts`: every class name and variable is frozen within 1.x.

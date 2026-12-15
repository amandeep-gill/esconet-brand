# Accessibility

Target: **WCAG 2.2 AA** (a superset of the 2.1 AA level referenced by EN 301 549 / the European Accessibility Act). The brand colours are _measured_, not assumed:
the full matrix is in [docs/contrast-matrix.md](docs/contrast-matrix.md) (generated; CI fails on drift).

Report an accessibility barrier by opening an issue or writing to esconet.marketing12@gmail.com.

## What holds without changing a single brand hex

All three neutrals already pass every pairing the Brand Kit prescribes (AAA: 12.77-16.70:1). Two things can **never** work and are forbidden:

| Never                                       | Because                                                                                                              |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Light grey text on paper (or paper on grey) | 1.31:1. No single grey can reach 4.5:1 on both paper and charcoal (ceiling 4.08:1, proven in `test/tokens.test.ts`). |
| Esconet Blue as text or border on charcoal  | 2.29:1. Separate dark surfaces with a **light grey border** (12.77:1), never colour alone.                           |

## Pairing rules

- **Text on an accent fill** (teal, light blue, crimson, yellow, green): use **charcoal** (5.00-11.18:1). Paper text on those fills fails (1.49-3.34:1). Only **Esconet Blue** takes paper text (7.30:1).
- **Accent as text on light backgrounds:** only **Esconet Blue** passes (7.30:1). Crimson (3.34:1) is fine for non-text UI (>=3:1); light blue, teal, yellow and green fail even 3:1 on light backgrounds, so **never rely on them alone**; pair with an icon, label or outline (WCAG 1.4.1, 1.4.11).
- **Accent as text on dark backgrounds:** teal, light blue, crimson, yellow and green pass (>=5.00:1 on charcoal). **Esconet Blue fails** (2.29:1 on charcoal).
- **Muted text:** dark mode: light grey (12.77:1). Light mode: charcoal at lighter weight/size (no sanctioned light-mode grey exists; see the proposed amendment in [docs/AMENDMENT-REQUEST.md](docs/AMENDMENT-REQUEST.md)).
- **Controls' borders** that identify an input need 3:1: use `--esc-border-strong`. `--esc-border-subtle` is decorative only.

All of the above are encoded as `ALLOWED_PAIRS`/`FORBIDDEN_PAIRS`, tested in CI, and **enforced on every remote manifest**.

## Built in

`prefers-color-scheme` + `data-theme`, `prefers-contrast: more` (subtle borders/muted text promote to strong), `color-scheme` set so native controls follow the theme.
Pure `#000000`/`#FFFFFF` are never tokens; per the Brand Kit they are available only as `FALLBACK_COLORS` for print/email/forced-colors situations.

## Not guaranteed by a token package

Focus visibility and size (2.4.11/2.5.8), target sizes, motion, text spacing (1.4.12; note code and data use the system monospace stack, so test long text there), heading structure, and screen-reader semantics are the application's responsibility. Test with axe plus manual keyboard/screen-reader passes.

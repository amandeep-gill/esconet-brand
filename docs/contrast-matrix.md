<!-- GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`). -->
# Contrast matrix (WCAG 2.x)

Computed from `brand/`. Legend: ✓✓ ≥ 7 (AAA text) · ✓ ≥ 4.5 (AA text) · ◐ ≥ 3 (large text / UI only) · ✗ < 3.
Contrast is symmetric, but *use* is directional: see the rules below.

| | charcoal | esconetBlue | lightBlue | teal | subtleYellow | lightGrey | paper | crimson | green |
|---|---|---|---|---|---|---|---|---|---|
| **charcoal** | – | 2.29 ✗ | 6.73 ✓ | 7.61 ✓✓ | 11.18 ✓✓ | 12.77 ✓✓ | 16.70 ✓✓ | 5.00 ✓ | 6.99 ✓ |
| **esconetBlue** | 2.29 ✗ | – | 2.94 ✗ | 3.33 ◐ | 4.89 ✓ | 5.58 ✓ | 7.30 ✓✓ | 2.19 ✗ | 3.06 ◐ |
| **lightBlue** | 6.73 ✓ | 2.94 ✗ | – | 1.13 ✗ | 1.66 ✗ | 1.90 ✗ | 2.48 ✗ | 1.35 ✗ | 1.04 ✗ |
| **teal** | 7.61 ✓✓ | 3.33 ◐ | 1.13 ✗ | – | 1.47 ✗ | 1.68 ✗ | 2.20 ✗ | 1.52 ✗ | 1.09 ✗ |
| **subtleYellow** | 11.18 ✓✓ | 4.89 ✓ | 1.66 ✗ | 1.47 ✗ | – | 1.14 ✗ | 1.49 ✗ | 2.24 ✗ | 1.60 ✗ |
| **lightGrey** | 12.77 ✓✓ | 5.58 ✓ | 1.90 ✗ | 1.68 ✗ | 1.14 ✗ | – | 1.31 ✗ | 2.55 ✗ | 1.83 ✗ |
| **paper** | 16.70 ✓✓ | 7.30 ✓✓ | 2.48 ✗ | 2.20 ✗ | 1.49 ✗ | 1.31 ✗ | – | 3.34 ◐ | 2.39 ✗ |
| **crimson** | 5.00 ✓ | 2.19 ✗ | 1.35 ✗ | 1.52 ✗ | 2.24 ✗ | 2.55 ✗ | 3.34 ◐ | – | 1.40 ✗ |
| **green** | 6.99 ✓ | 3.06 ◐ | 1.04 ✗ | 1.09 ✗ | 1.60 ✗ | 1.83 ✗ | 2.39 ✗ | 1.40 ✗ | – |

## Allowed pairs (enforced in CI and by the remote-manifest guard)

| Pair | Ratio | Min | Use |
|---|---|---|---|
| charcoal on paper | 16.70 | 4.5 | Primary text, light mode |
| charcoal on lightGrey | 12.77 | 4.5 | Text on secondary light background |
| paper on charcoal | 16.70 | 4.5 | Primary text, dark mode |
| lightGrey on charcoal | 12.77 | 4.5 | Alternative light text / muted text, dark mode |
| charcoal on teal | 7.61 | 4.5 | Text on teal fill (CTA) |
| charcoal on lightBlue | 6.73 | 4.5 | Text on light-blue fill (CTA) |
| charcoal on crimson | 5.00 | 4.5 | Text on crimson fill (error/destructive) |
| charcoal on subtleYellow | 11.18 | 4.5 | Text on subtleYellow fill (warning) |
| charcoal on green | 6.99 | 4.5 | Text on green fill (success) |
| paper on esconetBlue | 7.30 | 4.5 | Text on Esconet Blue fill (CTA) |
| esconetBlue on paper | 7.30 | 4.5 | Links / accent text, light mode |
| teal on charcoal | 7.61 | 4.5 | Accent text, dark mode |
| lightBlue on charcoal | 6.73 | 4.5 | Accent text, dark mode |
| crimson on charcoal | 5.00 | 4.5 | Error text, dark mode |
| subtleYellow on charcoal | 11.18 | 4.5 | Warning text, dark mode |
| green on charcoal | 6.99 | 4.5 | Success text, dark mode |
| esconetBlue on paper | 7.30 | 3 | Non-text UI, light mode |
| crimson on paper | 3.34 | 3 | Non-text UI (error outline), light mode |
| lightGrey on charcoal | 12.77 | 3 | Non-text UI (borders), dark mode |

## Forbidden pairs (documented, and asserted to be below their threshold)

| Pair | Ratio | Needs | Why |
|---|---|---|---|
| teal on paper | 2.20 | 3 | 2.20:1, below the 3:1 minimum. |
| esconetBlue on charcoal | 2.29 | 3 | 2.29:1, below the 3:1 minimum. |
| lightGrey on paper | 1.31 | 4.5 | 1.31:1, below the 4.5:1 minimum. |
| paper on lightGrey | 1.31 | 4.5 | 1.31:1, below the 4.5:1 minimum. |
| lightBlue on paper | 2.48 | 3 | 2.48:1, below the 3:1 minimum. |
| crimson on paper | 3.34 | 4.5 | 3.34:1, below the 4.5:1 minimum. |
| subtleYellow on paper | 1.49 | 3 | 1.49:1, below the 3:1 minimum. |
| green on paper | 2.39 | 3 | 2.39:1, below the 3:1 minimum. |
| paper on teal | 2.20 | 4.5 | 2.20:1, below the 4.5:1 minimum. |
| paper on lightBlue | 2.48 | 4.5 | 2.48:1, below the 4.5:1 minimum. |
| paper on crimson | 3.34 | 4.5 | 3.34:1, below the 4.5:1 minimum. |
| paper on subtleYellow | 1.49 | 4.5 | 1.49:1, below the 4.5:1 minimum. |
| paper on green | 2.39 | 4.5 | 2.39:1, below the 4.5:1 minimum. |

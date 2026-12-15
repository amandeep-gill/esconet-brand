# Draft: Esconet brand amendment request

**To:** Esconet brand owner / Esconet Technologies Limited · **Status:** draft, **nothing here is implemented in the package** (anything the Brand Kit does not cover is not approved).

## Why

Measured against the palette in `brand/` (paper `#F8F8F8`, charcoal `#111827`), every prescribed neutral pairing already passes AAA (charcoal on paper 16.70:1, light grey on charcoal 12.77:1), so **no change to the neutrals is proposed**.
Two needs cannot be met with the current colours (see `docs/contrast-matrix.md`):

1. **Muted/secondary text on light backgrounds.** Light grey is 1.31:1 on paper. No single grey can be ≥4.5:1 on both paper and charcoal (mathematical ceiling 4.08:1), so light and dark modes would need _different_ muted greys.
2. **Coloured text/icons on paper.** Of the accents only Esconet Blue passes 4.5:1 on paper (7.30:1). Light blue, teal, yellow and green fail even 3:1 on paper; crimson reaches 3.34:1.

Until approved, the package follows **rules instead of new colours**: muted text on light = charcoal; accent text on light = Esconet Blue; text on accent fills = charcoal (see `ACCESSIBILITY.md`).

## Proposal

None yet. Any on-light accent or muted-grey variant would be a **new brand value** and must be derived and approved by the brand owner (colour value, ratio on paper and on its surface, `contrast.json` pairs) before it is added to `brand/`. Once added, the generator, CI matrix and remote guard pick it up automatically.

## Decision requested

☐ Request a muted light-mode grey · ☐ Request on-light accent variants · ☐ Keep rule-based approach only

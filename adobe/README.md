# Adobe Express brand: "Esconet"

The Express brand (**not created yet**: the owner creates it in Adobe Express and records it in `STATE.json`) lets Express designs use the official colours, fonts and logos. `adobe/sync-payload.json` is **generated** from `brand/` (never edit it) and `STATE.json` records the payload the Express brand was last updated to.

## What the brand holds

| Section | Content                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------- |
| Colors  | One palette with the brand colours                                                                         |
| Logos   | The logos in `brand/logo/source` (three official files; five are placeholders until supplied)              |
| Fonts   | Manrope and Inter, weights 400, 500, 600 and 700. Roles: Header = Manrope Bold, Body = Inter Regular       |
| About   | Owner, taglines, type and colour rules, source of truth (Brand Kit and brand revision, no package version) |

## Updating after a brand change

1. Edit `brand/`, then `npm run generate` (rewrites `adobe/sync-payload.json`).
2. Update the Express brand to match the payload. The Adobe connector cannot edit brands: do it in Express (by hand, or ask Claude with the signed-in browser).
3. `npm run adobe:record` and commit `STATE.json`.

CI runs `npm run adobe:check` and fails when the brand changed but the recorded update did not. It cannot see edits made by hand in Express.

## Photoshop, Illustrator, InDesign

`npm run build:platforms` writes `dist/platforms/adobe/Esconet.ase`; releases attach it as `esconet-brand-adobe-<tag>.zip`.

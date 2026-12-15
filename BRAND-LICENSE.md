# Esconet Brand Assets Licence and Trademark Policy

**Who this is from:** Esconet Technologies Limited, owner of the Esconet brand.

## The Esconet Brand Assets

These are not open: all rights are reserved by Esconet Technologies Limited, except as stated in this policy.

- The names **Esconet** and **Esconet Technologies Limited**, and the Esconet logo in every form it is published (icon, horizontal, centred; full colour, white, mono).
- The taglines "Expertise That Speaks Through Technology." and "Precise in knowledge. Confident in communication. Credible in every claim."
- The Brand Kit documents.
- The Esconet **brand pack**: the specific colour palette, semantic roles and type selection, as the identity of Esconet.

## What you may do without asking

You may use the logos and names **unmodified**, for these purposes only, and only in the way the Brand Kit describes (right size, right colour variant for the background, legible, clear space around it):

1. **Co-branding** with Esconet next to your own logo.
2. **Sponsor** acknowledgements where Esconet is actually a sponsor.
3. **"Logo garden"** displays that list Esconet among other companies you genuinely work with.
4. **Educational or research** applications that actually use Esconet technologies and products.
5. **Factual references** to Esconet in plain text (for example "integrated with Esconet"), without the logo.
6. Any other use that Esconet Technologies Limited has **approved in writing**.

## What you may not do without written permission

- Modify, recolour, redraw, stretch, rotate, outline, animate or add effects to a logo (use the mono variant for one-colour needs).
- Use the names, logos or taglines in **your own** company, product, service, app, domain, software package or social-media account names.
- Suggest that Esconet **endorses, certifies, sponsors, partners with, or is the source of** you or your product.
- Ship the Esconet brand pack (palette, type selection, logos, taglines) as **your** brand identity, or build a look-alike of Esconet's identity that could confuse people about who you are.
- Register or use confusingly similar trademarks, domains or handles.

## Questions, permission requests, reports of misuse

Send them to the Esconet Marketing owner at **esconet.marketing12@gmail.com**, the only official contact for the Esconet brand. Esconet Technologies Limited may ask you to stop or correct any use that breaches this policy.

## Terms

- **Limited permission.** Any permission in or under this policy is non-exclusive, non-transferable and royalty-free unless agreed otherwise in writing. Esconet Technologies Limited may withdraw it by notice, and the use must then stop within a reasonable time. This does not limit uses permitted by law, or rights under the licences that cover the software and the fonts.
- **No warranty.** The Brand Assets are provided "as is", without warranty of any kind, express or implied, including title, non-infringement and fitness for a particular purpose.
- **Liability.** To the extent the law allows, Esconet Technologies Limited is not liable for any loss or damage arising from use of the Brand Assets.
- **Reserved rights.** All rights not expressly granted are reserved. Goodwill arising from use of the names, logos and taglines belongs to Esconet Technologies Limited.
- **In writing.** "Written permission", "written approval" and "in writing" mean an e-mail sent from esconet.marketing12@gmail.com or a document signed by an authorised signatory of Esconet Technologies Limited.
- **Changes.** Esconet Technologies Limited may update this policy. The current version published by Esconet Technologies Limited applies, and where it differs from usage statements in a Brand Kit, this policy applies.
- **Severability.** If any term cannot be enforced, the rest of the policy is not affected.
- **Governing law.** This policy is governed by the laws of India. The courts at New Delhi have non-exclusive jurisdiction.

**DRAFT version 0.1, prepared 2026-12-15 for review by Esconet Technologies Limited and its legal counsel. Not yet in force.** The structure follows the policy of the brand system this package is built on; the terms, the governing law and the New Delhi courts are carried over and must be confirmed by counsel.

<!-- public-end -->

## About this repository (not part of the public policy page)

**Status:** DRAFT. The usage rules come from the Esconet brand deck (`Esconet Brand Guid.pptx`) and the Brand Kit v1.0 built from it; the legal wording is unreviewed.

This repository is **two things with two licences**:

|                                                                                                                                                | Licence                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **The software**: generators, build scripts, CSS/React/React Native/web-component source, tests, docs, workflows (everything not listed below) | **Apache License 2.0** ([LICENSE](LICENSE)). Use it for anything, including your own brand.                                                    |
| **The Esconet Brand Assets** (listed below)                                                                                                    | **Not open source.** All rights reserved by Esconet Technologies Limited, except as stated here.                                               |
| **The fonts** (Manrope and Inter in `brand/fonts`, `dist/fonts`, `dist/css/fonts`)                                                             | Their own **SIL Open Font License 1.1** (see `brand/fonts/licenses/` and `dist/licenses/`). Free to use, unmodified or modified under the OFL. |

Nothing in the Apache License grants any right to Esconet's trade names, trademarks or service marks (Apache-2.0 section 6).

### Where the Brand Assets live

| Asset                                                                                                                                                                 | Where it lives                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| The names **Esconet** and **Esconet Technologies Limited**, and the Esconet logo in every form it is published (icon, centered, horizontal; full colour, white, mono) | `brand/logo/**`, `dist/logo/**` (favicons, app icons, social card), `@esconet/brand/logo/*`                                                    |
| The taglines "Expertise That Speaks Through Technology." and "Precise in knowledge. Confident in communication. Credible in every claim."                             | `brand/content.json`, generated outputs                                                                                                        |
| The Brand Kit documents                                                                                                                                               | `brand/kit/**`, any generated Brand Kit PDF                                                                                                    |
| The Esconet **brand pack**: the specific colour palette, semantic roles and type selection, as the identity of Esconet                                                | `brand/tokens/**`, `brand/contrast.json`, `brand/content.json`, and the files generated from them in the **official** `@esconet/brand` package |

Apps, sites and documents **built by or for Esconet** use the official package under their internal authority.

### Additional terms for the repository and packages

- Do not use the names, logos or taglines in **your own** package (for example the `@esconet` npm scope, `esconet-*` PyPI names) or repository names, and do not present a fork as the official Esconet package.

### Using this repository for your own brand

The software is designed to be reused: the whole identity lives in `brand/`, and everything else is generated from it. To build **your own** brand system, fork or copy the repository under Apache-2.0 (give a fork its own repository name before publishing it as your brand) and follow [docs/USE-FOR-YOUR-OWN-BRAND.md](docs/USE-FOR-YOUR-OWN-BRAND.md): replace the contents of `brand/` with your own, remove the Esconet Brand Assets above, and rename the packages. Do **not** keep Esconet's names, logos, taglines or brand pack in your fork.

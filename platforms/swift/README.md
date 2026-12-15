# EsconetBrand (Swift / SwiftUI)

Add the package by URL (`https://github.com/Esconet-Technologies/esconet-brand`, product `EsconetBrand`), then:

```swift
import EsconetBrand

Text("Expertise That Speaks Through Technology.")
    .font(EsconetFonts.display(EsconetFontSize.s4xl))
    .foregroundStyle(EsconetRole.fgStrong)      // follows light/dark automatically
    .padding(EsconetSpace.s4)
```

Use roles (`EsconetRole`), not raw `EsconetPalette` colours. Call `EsconetFonts.register()` once at launch (release builds bundle the fonts).
Generated from `brand/`; do not edit `Tokens.swift` or the root `Package.swift`. Compiled in CI (`platforms.yml`, macOS runner).

The Esconet name, logos and taglines are trademarks of Esconet Technologies Limited (BRAND-LICENSE.md). Software: Apache-2.0.

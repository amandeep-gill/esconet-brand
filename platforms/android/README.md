# esconet-brand (Android)

Kotlin + Jetpack Compose theme and plain XML resources (`esc_*` colours and dimens, with `values-night` for dark).

```kotlin
EsconetTheme { Text("Expertise That Speaks Through Technology.", color = LocalEsconetRoles.current.fgStrong) }
```

XML: `@color/esc_fg`, `@color/esc_accent_fill`, `@dimen/esc_space_4` (follow day/night automatically). Fonts are bundled in `res/font` by the release build.
Generated from `brand/`; do not edit `Tokens.kt` or the `esconet_*.xml` resources. Compiled in CI (`platforms.yml`).

The Esconet name, logos and taglines are trademarks of Esconet Technologies Limited (BRAND-LICENSE.md). Software: Apache-2.0.

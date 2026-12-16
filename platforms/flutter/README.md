# esconet_brand (Flutter)

Esconet palette, semantic roles, spacing/radius/type scales and Material 3 light/dark themes.

```dart
MaterialApp(theme: esconetLightTheme(), darkTheme: esconetDarkTheme(), themeMode: ThemeMode.system);
final r = esconetLightRoles; // r.fg, r.bg, r.accentFill ... use roles, not raw EsconetPalette colours
```

Fonts (Manrope, Inter) and logos are staged into `assets/` by `npm run build:platforms` in the repository and are
bundled in release archives. Generated from `brand/`; do not edit `lib/src/tokens.dart` or `pubspec.yaml`.

Status: generated and statically checked in this repository's tests; compiled in CI by `.github/workflows/platforms.yml`.

Licence: software Apache-2.0; Esconet name, logos and taglines are trademarks of Esconet Technologies Limited (BRAND-LICENSE.md).

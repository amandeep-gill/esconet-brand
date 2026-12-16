import 'package:flutter/material.dart';

import 'tokens.dart';

ColorScheme _scheme(Brightness brightness, EsconetRoles r) => ColorScheme(
      brightness: brightness,
      primary: r.accentFill,
      onPrimary: r.onAccentFill,
      secondary: r.accentFill,
      onSecondary: r.onAccentFill,
      error: r.danger,
      onError: r.onStatus,
      surface: r.bg,
      onSurface: r.fg,
      onSurfaceVariant: r.fgMuted,
      surfaceContainerHighest: r.bgAlt,
      outline: r.borderStrong,
      outlineVariant: r.borderSubtle,
    );

TextTheme _textTheme(EsconetRoles r) {
  TextStyle display(double size, FontWeight w) =>
      TextStyle(fontFamily: EsconetFonts.display, fontSize: size, fontWeight: w, color: r.fgStrong, height: 1.2);
  TextStyle body(double size, [FontWeight w = FontWeight.w400]) =>
      TextStyle(fontFamily: EsconetFonts.body, fontSize: size, fontWeight: w, color: r.fg, height: 1.5);
  return TextTheme(
    displayLarge: display(EsconetFontSize.s6xl, FontWeight.w700),
    displayMedium: display(EsconetFontSize.s5xl, FontWeight.w700),
    displaySmall: display(EsconetFontSize.s4xl, FontWeight.w700),
    headlineLarge: display(EsconetFontSize.s3xl, FontWeight.w700),
    headlineMedium: display(EsconetFontSize.s2xl, FontWeight.w600),
    headlineSmall: display(EsconetFontSize.xl, FontWeight.w600),
    titleLarge: display(EsconetFontSize.lg, FontWeight.w600),
    titleMedium: body(EsconetFontSize.base, FontWeight.w600),
    titleSmall: body(EsconetFontSize.sm, FontWeight.w600),
    bodyLarge: body(EsconetFontSize.lg),
    bodyMedium: body(EsconetFontSize.base),
    bodySmall: body(EsconetFontSize.sm),
    labelLarge: body(EsconetFontSize.base, FontWeight.w600),
    labelMedium: body(EsconetFontSize.sm, FontWeight.w500),
    labelSmall: body(EsconetFontSize.xs, FontWeight.w500),
  );
}

ThemeData _theme(Brightness brightness, EsconetRoles r) {
  final shape = RoundedRectangleBorder(borderRadius: BorderRadius.circular(EsconetRadius.md));
  return ThemeData(
    useMaterial3: true,
    brightness: brightness,
    colorScheme: _scheme(brightness, r),
    scaffoldBackgroundColor: r.bg,
    textTheme: _textTheme(r),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        backgroundColor: r.accentFill,
        foregroundColor: r.onAccentFill,
        minimumSize: const Size(44, 44),
        shape: shape,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        foregroundColor: r.fg,
        side: BorderSide(color: r.borderStrong, width: 2),
        minimumSize: const Size(44, 44),
        shape: shape,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(EsconetRadius.md),
        borderSide: BorderSide(color: r.borderStrong, width: 2),
      ),
    ),
    cardTheme: CardThemeData(
      color: r.bg,
      elevation: 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(EsconetRadius.lg),
        side: BorderSide(color: r.borderSubtle),
      ),
    ),
    dividerColor: r.borderSubtle,
  );
}

/// Material 3 theme for light mode.
ThemeData esconetLightTheme() => _theme(Brightness.light, esconetLightRoles);

/// Material 3 theme for dark mode.
ThemeData esconetDarkTheme() => _theme(Brightness.dark, esconetDarkRoles);

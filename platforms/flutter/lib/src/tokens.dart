// GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`).
import 'dart:ui' show Color;

const String esconetBrandVersion = "1.0.0";
const int esconetBrandRevision = 1;
const String esconetDescriptor = "enterprise technology solutions";
const String esconetPrimaryTagline = "Expertise That Speaks Through Technology.";
const String esconetSecondaryTagline = "Precise in knowledge. Confident in communication. Credible in every claim.";

/// Brand palette (Brand Kit v1.0). Never use any other shade of black, grey or white.
abstract final class EsconetPalette {
  static const Color charcoal = Color(0xFF111827);
  static const Color esconetBlue = Color(0xFF00529F);
  static const Color lightBlue = Color(0xFF00AAED);
  static const Color teal = Color(0xFF00BFA6);
  static const Color subtleYellow = Color(0xFFF9C730);
  static const Color lightGrey = Color(0xFFDDDADA);
  static const Color paper = Color(0xFFF8F8F8);
  static const Color crimson = Color(0xFFFF3B30);
  static const Color green = Color(0xFF10B981);
}

/// Semantic roles per theme: the contrast-checked pairings. Style with roles, not raw palette.
class EsconetRoles {
  const EsconetRoles({
    required this.bg,
    required this.fg,
    required this.fgStrong,
    required this.fgMuted,
    required this.bgAlt,
    required this.fgOnAlt,
    required this.accent,
    required this.borderStrong,
    required this.borderSubtle,
    required this.accentFill,
    required this.onAccentFill,
    required this.accentFillHover,
    required this.indicator,
    required this.danger,
    required this.warning,
    required this.success,
    required this.onStatus,
  });
  final Color bg;
  final Color fg;
  final Color fgStrong;
  final Color fgMuted;
  final Color bgAlt;
  final Color fgOnAlt;
  final Color accent;
  final Color borderStrong;
  final Color borderSubtle;
  final Color accentFill;
  final Color onAccentFill;
  final Color accentFillHover;
  final Color indicator;
  final Color danger;
  final Color warning;
  final Color success;
  final Color onStatus;
}

const EsconetRoles esconetLightRoles = EsconetRoles(
  bg: EsconetPalette.paper,
  fg: EsconetPalette.charcoal,
  fgStrong: EsconetPalette.charcoal,
  fgMuted: EsconetPalette.charcoal,
  bgAlt: EsconetPalette.paper,
  fgOnAlt: EsconetPalette.charcoal,
  accent: EsconetPalette.esconetBlue,
  borderStrong: EsconetPalette.charcoal,
  borderSubtle: EsconetPalette.lightGrey,
  accentFill: EsconetPalette.esconetBlue,
  onAccentFill: EsconetPalette.paper,
  accentFillHover: EsconetPalette.charcoal,
  indicator: EsconetPalette.esconetBlue,
  danger: EsconetPalette.crimson,
  warning: EsconetPalette.subtleYellow,
  success: EsconetPalette.green,
  onStatus: EsconetPalette.charcoal,
);
const EsconetRoles esconetDarkRoles = EsconetRoles(
  bg: EsconetPalette.charcoal,
  fg: EsconetPalette.paper,
  fgStrong: EsconetPalette.paper,
  fgMuted: EsconetPalette.lightGrey,
  bgAlt: EsconetPalette.charcoal,
  fgOnAlt: EsconetPalette.paper,
  accent: EsconetPalette.lightBlue,
  borderStrong: EsconetPalette.lightGrey,
  borderSubtle: EsconetPalette.lightGrey,
  accentFill: EsconetPalette.lightBlue,
  onAccentFill: EsconetPalette.charcoal,
  accentFillHover: EsconetPalette.teal,
  indicator: EsconetPalette.lightBlue,
  danger: EsconetPalette.crimson,
  warning: EsconetPalette.subtleYellow,
  success: EsconetPalette.green,
  onStatus: EsconetPalette.charcoal,
);

abstract final class EsconetSpace {
  static const double s0 = 0;
  static const double s1 = 4;
  static const double s2 = 8;
  static const double s3 = 12;
  static const double s4 = 16;
  static const double s5 = 20;
  static const double s6 = 24;
  static const double s8 = 32;
  static const double s10 = 40;
  static const double s12 = 48;
  static const double s16 = 64;
  static const double s20 = 80;
  static const double s24 = 96;
  static const double s0_5 = 2;
}
abstract final class EsconetRadius {
  static const double none = 0;
  static const double sm = 2;
  static const double md = 4;
  static const double lg = 8;
  static const double xl = 12;
  static const double full = 9999;
}
abstract final class EsconetFontSize {
  static const double xs = 12;
  static const double sm = 14;
  static const double base = 16;
  static const double lg = 18;
  static const double xl = 20;
  static const double s2xl = 24;
  static const double s3xl = 30;
  static const double s4xl = 36;
  static const double s5xl = 48;
  static const double s6xl = 60;
}
abstract final class EsconetFonts {
  static const String display = "Manrope";
  static const String body = "Inter";
  static const String mono = "ui-monospace";
}

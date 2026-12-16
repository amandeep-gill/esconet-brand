// GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`).
package com.esconet.brand

import androidx.compose.ui.graphics.Color

object EsconetBrand {
    const val VERSION = "1.0.1"
    const val REVISION = 1
    const val DESCRIPTOR = "enterprise technology solutions"
    const val PRIMARY_TAGLINE = "Expertise That Speaks Through Technology."
    const val SECONDARY_TAGLINE = "Precise in knowledge. Confident in communication. Credible in every claim."
}

/** Brand palette (Brand Kit v1.0). Never use any other shade of black, grey or white. */
object EsconetPalette {
    val charcoal = Color(0xFF111827)
    val esconetBlue = Color(0xFF00529F)
    val lightBlue = Color(0xFF00AAED)
    val teal = Color(0xFF00BFA6)
    val subtleYellow = Color(0xFFF9C730)
    val lightGrey = Color(0xFFDDDADA)
    val paper = Color(0xFFF8F8F8)
    val crimson = Color(0xFFFF3B30)
    val green = Color(0xFF10B981)
}

data class EsconetRoles(
    val bg: Color,
    val fg: Color,
    val fgStrong: Color,
    val fgMuted: Color,
    val bgAlt: Color,
    val fgOnAlt: Color,
    val accent: Color,
    val borderStrong: Color,
    val borderSubtle: Color,
    val accentFill: Color,
    val onAccentFill: Color,
    val accentFillHover: Color,
    val indicator: Color,
    val danger: Color,
    val warning: Color,
    val success: Color,
    val onStatus: Color,
)

val EsconetLightRoles = EsconetRoles(
    bg = EsconetPalette.paper,
    fg = EsconetPalette.charcoal,
    fgStrong = EsconetPalette.charcoal,
    fgMuted = EsconetPalette.charcoal,
    bgAlt = EsconetPalette.paper,
    fgOnAlt = EsconetPalette.charcoal,
    accent = EsconetPalette.esconetBlue,
    borderStrong = EsconetPalette.charcoal,
    borderSubtle = EsconetPalette.lightGrey,
    accentFill = EsconetPalette.esconetBlue,
    onAccentFill = EsconetPalette.paper,
    accentFillHover = EsconetPalette.charcoal,
    indicator = EsconetPalette.esconetBlue,
    danger = EsconetPalette.crimson,
    warning = EsconetPalette.subtleYellow,
    success = EsconetPalette.green,
    onStatus = EsconetPalette.charcoal,
)
val EsconetDarkRoles = EsconetRoles(
    bg = EsconetPalette.charcoal,
    fg = EsconetPalette.paper,
    fgStrong = EsconetPalette.paper,
    fgMuted = EsconetPalette.lightGrey,
    bgAlt = EsconetPalette.charcoal,
    fgOnAlt = EsconetPalette.paper,
    accent = EsconetPalette.lightBlue,
    borderStrong = EsconetPalette.lightGrey,
    borderSubtle = EsconetPalette.lightGrey,
    accentFill = EsconetPalette.lightBlue,
    onAccentFill = EsconetPalette.charcoal,
    accentFillHover = EsconetPalette.teal,
    indicator = EsconetPalette.lightBlue,
    danger = EsconetPalette.crimson,
    warning = EsconetPalette.subtleYellow,
    success = EsconetPalette.green,
    onStatus = EsconetPalette.charcoal,
)

/** dp values. */
object EsconetSpace {
    const val s0 = 0f
    const val s1 = 4f
    const val s2 = 8f
    const val s3 = 12f
    const val s4 = 16f
    const val s5 = 20f
    const val s6 = 24f
    const val s8 = 32f
    const val s10 = 40f
    const val s12 = 48f
    const val s16 = 64f
    const val s20 = 80f
    const val s24 = 96f
    const val s0_5 = 2f
}
object EsconetRadius {
    const val none = 0f
    const val sm = 2f
    const val md = 4f
    const val lg = 8f
    const val xl = 12f
    const val full = 9999f
}
/** sp values. */
object EsconetFontSize {
    const val xs = 12f
    const val sm = 14f
    const val base = 16f
    const val lg = 18f
    const val xl = 20f
    const val s2xl = 24f
    const val s3xl = 30f
    const val s4xl = 36f
    const val s5xl = 48f
    const val s6xl = 60f
}

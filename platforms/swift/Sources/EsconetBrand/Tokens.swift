// GENERATED FILE: DO NOT EDIT. Source: brand/ (run `npm run generate`).
import SwiftUI

public enum EsconetBrand {
    public static let version = "1.0.2"
    public static let revision = 1
    public static let descriptor = "enterprise technology solutions"
    public static let primaryTagline = "Expertise That Speaks Through Technology."
    public static let secondaryTagline = "Precise in knowledge. Confident in communication. Credible in every claim."
}

/// Brand palette (Brand Kit v1.0). Never use any other shade of black, grey or white.
public enum EsconetPalette {
    public static let charcoal = EsconetColor(hex: 0x111827)
    public static let esconetBlue = EsconetColor(hex: 0x00529F)
    public static let lightBlue = EsconetColor(hex: 0x00AAED)
    public static let teal = EsconetColor(hex: 0x00BFA6)
    public static let subtleYellow = EsconetColor(hex: 0xF9C730)
    public static let lightGrey = EsconetColor(hex: 0xDDDADA)
    public static let paper = EsconetColor(hex: 0xF8F8F8)
    public static let crimson = EsconetColor(hex: 0xFF3B30)
    public static let green = EsconetColor(hex: 0x10B981)
}

/// Semantic roles: dynamic colours that follow light/dark automatically. Style with roles, not raw palette.
public enum EsconetRole {
    public static let bg = Color.esconetDynamic(light: EsconetPalette.paper, dark: EsconetPalette.charcoal)
    public static let fg = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.paper)
    public static let fgStrong = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.paper)
    public static let fgMuted = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.lightGrey)
    public static let bgAlt = Color.esconetDynamic(light: EsconetPalette.paper, dark: EsconetPalette.charcoal)
    public static let fgOnAlt = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.paper)
    public static let accent = Color.esconetDynamic(light: EsconetPalette.esconetBlue, dark: EsconetPalette.lightBlue)
    public static let borderStrong = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.lightGrey)
    public static let borderSubtle = Color.esconetDynamic(light: EsconetPalette.lightGrey, dark: EsconetPalette.lightGrey)
    public static let accentFill = Color.esconetDynamic(light: EsconetPalette.esconetBlue, dark: EsconetPalette.lightBlue)
    public static let onAccentFill = Color.esconetDynamic(light: EsconetPalette.paper, dark: EsconetPalette.charcoal)
    public static let accentFillHover = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.teal)
    public static let indicator = Color.esconetDynamic(light: EsconetPalette.esconetBlue, dark: EsconetPalette.lightBlue)
    public static let danger = Color.esconetDynamic(light: EsconetPalette.crimson, dark: EsconetPalette.crimson)
    public static let warning = Color.esconetDynamic(light: EsconetPalette.subtleYellow, dark: EsconetPalette.subtleYellow)
    public static let success = Color.esconetDynamic(light: EsconetPalette.green, dark: EsconetPalette.green)
    public static let onStatus = Color.esconetDynamic(light: EsconetPalette.charcoal, dark: EsconetPalette.charcoal)
}

public enum EsconetSpace {
    public static let s0: CGFloat = 0
    public static let s1: CGFloat = 4
    public static let s2: CGFloat = 8
    public static let s3: CGFloat = 12
    public static let s4: CGFloat = 16
    public static let s5: CGFloat = 20
    public static let s6: CGFloat = 24
    public static let s8: CGFloat = 32
    public static let s10: CGFloat = 40
    public static let s12: CGFloat = 48
    public static let s16: CGFloat = 64
    public static let s20: CGFloat = 80
    public static let s24: CGFloat = 96
    public static let s0_5: CGFloat = 2
}
public enum EsconetRadius {
    public static let none: CGFloat = 0
    public static let sm: CGFloat = 2
    public static let md: CGFloat = 4
    public static let lg: CGFloat = 8
    public static let xl: CGFloat = 12
    public static let full: CGFloat = 9999
}
public enum EsconetFontSize {
    public static let xs: CGFloat = 12
    public static let sm: CGFloat = 14
    public static let base: CGFloat = 16
    public static let lg: CGFloat = 18
    public static let xl: CGFloat = 20
    public static let s2xl: CGFloat = 24
    public static let s3xl: CGFloat = 30
    public static let s4xl: CGFloat = 36
    public static let s5xl: CGFloat = 48
    public static let s6xl: CGFloat = 60
}
public enum EsconetFontName {
    public static let display = "Manrope"
    public static let body = "Inter"
    public static let mono = "ui-monospace"
}

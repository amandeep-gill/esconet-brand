package com.esconet.brand

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf

val LocalEsconetRoles = staticCompositionLocalOf { EsconetLightRoles }

private fun scheme(r: EsconetRoles, dark: Boolean): ColorScheme {
    val base = if (dark) darkColorScheme() else lightColorScheme()
    return base.copy(
        primary = r.accentFill,
        onPrimary = r.onAccentFill,
        secondary = r.accentFill,
        onSecondary = r.onAccentFill,
        error = r.danger,
        onError = r.onStatus,
        background = r.bg,
        onBackground = r.fg,
        surface = r.bg,
        onSurface = r.fg,
        onSurfaceVariant = r.fgMuted,
        surfaceVariant = r.bgAlt,
        outline = r.borderStrong,
        outlineVariant = r.borderSubtle,
    )
}

/** Wrap your app: `EsconetTheme { ... }`. Read roles with `LocalEsconetRoles.current` (use roles, not raw EsconetPalette). */
@Composable
fun EsconetTheme(darkTheme: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    val roles = if (darkTheme) EsconetDarkRoles else EsconetLightRoles
    CompositionLocalProvider(LocalEsconetRoles provides roles) {
        MaterialTheme(colorScheme = scheme(roles, darkTheme), content = content)
    }
}

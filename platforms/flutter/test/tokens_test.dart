import 'package:flutter_test/flutter_test.dart';
import 'package:esconet_brand/esconet_brand.dart';

void main() {
  test('palette matches the Brand Kit', () {
    expect(EsconetPalette.teal.toARGB32(), 0xFF00BFA6);
    expect(EsconetPalette.charcoal.toARGB32(), 0xFF111827);
  });

  test('roles resolve per theme', () {
    expect(esconetLightRoles.bg, EsconetPalette.paper);
    expect(esconetDarkRoles.bg, EsconetPalette.charcoal);
    expect(esconetDarkRoles.fgMuted, EsconetPalette.lightGrey);
  });

  test('themes build', () {
    expect(esconetLightTheme().colorScheme.primary, esconetLightRoles.accentFill);
    expect(esconetDarkTheme().colorScheme.primary, esconetDarkRoles.accentFill);
  });
}

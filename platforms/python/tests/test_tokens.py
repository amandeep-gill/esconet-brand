import unittest

from esconet_brand import LOGOS, PALETTE, SEMANTIC, TAGLINES
from esconet_brand.charts import matplotlib_rc, plotly_template


class TokenTests(unittest.TestCase):
    def test_palette_matches_brand_kit(self):
        self.assertEqual(PALETTE["teal"], "#00BFA6")
        self.assertEqual(PALETTE["charcoal"], "#111827")
        self.assertEqual(len(PALETTE), 9)

    def test_roles(self):
        self.assertEqual(SEMANTIC["light"]["bg"], PALETTE["paper"])
        self.assertEqual(SEMANTIC["dark"]["bg"], PALETTE["charcoal"])
        self.assertEqual(set(SEMANTIC["light"]), set(SEMANTIC["dark"]))

    def test_taglines_and_logos(self):
        self.assertEqual(TAGLINES["primary"], "Expertise That Speaks Through Technology.")
        self.assertEqual(len(LOGOS), 8)

    def test_chart_themes_use_brand_colours_only(self):
        brand = set(PALETTE.values())
        rc = matplotlib_rc("dark")
        self.assertEqual(rc["figure.facecolor"], PALETTE["charcoal"])
        tpl = plotly_template("light")["layout"]
        self.assertTrue(set(tpl["colorway"]) <= brand)
        self.assertIn(tpl["paper_bgcolor"], brand)


if __name__ == "__main__":
    unittest.main()

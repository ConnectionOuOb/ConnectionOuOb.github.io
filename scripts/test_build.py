#!/usr/bin/env python3
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class SiteShellTests(unittest.TestCase):
    def test_required_shell_files_exist(self):
        for rel in (
            "index.html",
            "404.html",
            "assets/style.css",
            "assets/app.js",
            "assets/favicon.svg",
        ):
            self.assertTrue((ROOT / rel).is_file(), rel)

    def test_index_has_csp_and_skip_link(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn("Content-Security-Policy", html)
        self.assertIn('href="#main"', html)
        self.assertIn('lang="zh-Hant"', html)
        self.assertNotIn("fonts.googleapis.com", html)

    def test_app_js_has_english_and_traditional_chinese(self):
        js = (ROOT / "assets/app.js").read_text(encoding="utf-8")
        self.assertIn('"zh-Hant"', js)
        self.assertIn("en:", js)
        self.assertNotIn("zh-CN", js)
        self.assertNotIn("zh-Hans", js)

    def test_demo_redirects_are_preserved(self):
        for rel in (
            "Laozi/index.html",
            "Mencius/index.html",
            "TheAnalects/index.html",
            "YiFangJhen/index.html",
            "zhuangzi/index.html",
            "TeaHexagram/index.html",
        ):
            text = (ROOT / rel).read_text(encoding="utf-8")
            self.assertIn("nycu-tce.github.io", text)


if __name__ == "__main__":
    unittest.main()

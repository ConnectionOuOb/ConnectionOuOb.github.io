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
            "README.md",
            "README.zh-TW.md",
        ):
            self.assertTrue((ROOT / rel).is_file(), rel)

    def test_index_has_csp_and_skip_link(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn("Content-Security-Policy", html)
        self.assertIn('href="#main"', html)
        self.assertIn('lang="zh-Hant"', html)
        self.assertNotIn("fonts.googleapis.com", html)
        self.assertIn("https://github.com/ConnectionOuOb/ProteinAgentV1", html)
        self.assertNotIn("https://github.com/ConnectionOuOb/ProteinAgent\"", html)
        self.assertIn('href="./Zhuangzi/"', html)
        self.assertIn(">Dart</span>", html)

    def test_404_uses_root_absolute_assets(self):
        html = (ROOT / "404.html").read_text(encoding="utf-8")
        self.assertIn('href="/assets/style.css"', html)
        self.assertIn('href="/assets/favicon.svg"', html)
        self.assertIn('href="/"', html)
        self.assertNotIn('href="./assets/', html)

    def test_app_js_has_english_and_traditional_chinese(self):
        js = (ROOT / "assets/app.js").read_text(encoding="utf-8")
        self.assertIn('"zh-Hant"', js)
        self.assertIn("en:", js)
        self.assertNotIn("zh-CN", js)
        self.assertNotIn("zh-Hans", js)

    def test_classic_project_paths_are_not_shadowed(self):
        for rel in ("Laozi", "Mencius", "TheAnalects", "YiFangJhen", "Zhuangzi"):
            self.assertFalse((ROOT / rel).exists(), rel)

    def test_legacy_aliases_redirect_to_project_pages(self):
        mapping = {
            "zhuangzi/index.html": "/Zhuangzi/",
            "莊子通覽圖/index.html": "/Zhuangzi/",
            "道德經通覽圖/index.html": "/Laozi/",
            "論語全覽圖/index.html": "/TheAnalects/",
            "孟子全覽圖/index.html": "/Mencius/",
            "易方陣/index.html": "/YiFangJhen/",
        }
        for rel, dest in mapping.items():
            text = (ROOT / rel).read_text(encoding="utf-8")
            self.assertIn(dest, text, rel)

    def test_tea_and_ebook_keep_external_redirects(self):
        for rel in (
            "TeaHexagram/index.html",
            "茶、易經/index.html",
            "ebook/index.html",
        ):
            text = (ROOT / rel).read_text(encoding="utf-8")
            self.assertIn("nycu-tce.github.io", text)
            self.assertIn("location.pathname", text)

    def test_flutter_shell_metadata(self):
        mol = (ROOT / "FlutterMol/index.html").read_text(encoding="utf-8")
        self.assertIn("protein structure viewer", mol)
        self.assertNotIn("portein", mol)
        self.assertNotIn("framwork", mol)
        self.assertIn('name="viewport"', mol)
        resume = (ROOT / "resume-generator/index.html").read_text(encoding="utf-8")
        self.assertIn("<title>Resume Generator</title>", resume)
        self.assertNotIn("hispeed", resume)
        manifest = (ROOT / "resume-generator/manifest.json").read_text(encoding="utf-8")
        self.assertNotIn("#hexcode", manifest)
        self.assertNotIn("hispeed", manifest)


if __name__ == "__main__":
    unittest.main()

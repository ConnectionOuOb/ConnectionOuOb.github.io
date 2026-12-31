#!/usr/bin/env python3
"""Assemble a Pages artifact: copy published files, drop debug leftovers, fail closed."""

from __future__ import annotations

import os
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"

SKIP_DIR_NAMES = {
    ".git",
    ".github",
    "scripts",
    "dist",
    "__pycache__",
    "node_modules",
}
SKIP_FILE_NAMES = {
    ".gitignore",
    ".last_build_id",
}
SKIP_SUFFIXES = {".map", ".symbols"}
REQUIRED = (
    "index.html",
    "404.html",
    "assets/style.css",
    "assets/app.js",
    "assets/favicon.svg",
    "robots.txt",
    "sitemap.xml",
)
MAX_BYTES = 900 * 1024 * 1024


def should_skip_file(path: Path) -> bool:
    if path.name in SKIP_FILE_NAMES:
        return True
    if path.suffix in SKIP_SUFFIXES:
        return True
    return False


def copy_tree() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)

    for dirpath, dirnames, filenames in os.walk(ROOT):
        current = Path(dirpath)
        dirnames[:] = [name for name in dirnames if name not in SKIP_DIR_NAMES]
        rel_dir = current.relative_to(ROOT)
        if rel_dir.parts and rel_dir.parts[0] in SKIP_DIR_NAMES:
            continue
        target_dir = DIST / rel_dir
        target_dir.mkdir(parents=True, exist_ok=True)
        for name in filenames:
            src = current / name
            if should_skip_file(src):
                continue
            shutil.copy2(src, target_dir / name)


def validate() -> None:
    missing = [rel for rel in REQUIRED if not (DIST / rel).is_file()]
    if missing:
        raise SystemExit("missing required files: " + ", ".join(missing))

    index = (DIST / "index.html").read_text(encoding="utf-8")
    if "Content-Security-Policy" not in index:
        raise SystemExit("index.html is missing a Content-Security-Policy meta tag")
    if 'lang="zh-Hant"' not in index and "lang='zh-Hant'" not in index:
        raise SystemExit("index.html must declare Traditional Chinese as the default language")

    total = 0
    for path in DIST.rglob("*"):
        if path.is_file():
            total += path.stat().st_size
            if path.suffix in SKIP_SUFFIXES or path.name == ".last_build_id":
                raise SystemExit(f"debug artifact leaked into dist: {path.relative_to(DIST)}")
    if total > MAX_BYTES:
        raise SystemExit(f"dist is {total} bytes; limit is {MAX_BYTES}")
    print(f"built {DIST} ({total} bytes)")


def main() -> int:
    copy_tree()
    validate()
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Sitewide SEO/trust pass for Think Tech Daily static articles.

Run from the project root:  python3 scripts/apply_seo_trust_fixes.py

Idempotent exact-string replacements in articles/*.html only:
- "Think Tech Editorial" byline/author -> "Waseque Arafat" (named editor)
- author avatar initials TT -> WA
- placeholder social hrefs (x.com / github.com / linkedin.com) -> real profiles

It does not touch titles, content, dates, ads, or analytics.
Safe to re-run: already-fixed files are skipped.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARTICLES = ROOT / "articles"

REPLACEMENTS = [
    ("Think Tech Editorial", "Waseque Arafat"),
    (">TT</span>", ">WA</span>"),
    ('href="https://x.com"', 'href="https://x.com/WasequeA92906"'),
    ('href="https://github.com"', 'href="https://github.com/Waseque1000"'),
    ('href="https://linkedin.com"', 'href="https://medium.com/@waseque.ndc"'),
    ('aria-label="Think Tech Daily on X"', 'aria-label="Waseque Arafat on X"'),
    ('aria-label="Think Tech Daily on GitHub"', 'aria-label="Waseque Arafat on GitHub"'),
    ('aria-label="Think Tech Daily on LinkedIn"', 'aria-label="Waseque Arafat on Medium"'),
]


def main() -> None:
    changed = 0
    total = 0
    for path in sorted(ARTICLES.glob("*.html")):
        total += 1
        text = path.read_text(encoding="utf-8")
        updated = text
        for old, new in REPLACEMENTS:
            updated = updated.replace(old, new)
        if updated != text:
            path.write_text(updated, encoding="utf-8")
            changed += 1
    print(f"Checked {total} article files; updated {changed}.")


if __name__ == "__main__":
    main()

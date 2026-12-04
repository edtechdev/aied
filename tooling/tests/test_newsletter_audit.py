from __future__ import annotations

import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "tooling" / "scripts" / "audit-newsletter-locales.py"
spec = importlib.util.spec_from_file_location("audit_newsletter_locales", SCRIPT)
assert spec and spec.loader
audit_module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = audit_module
spec.loader.exec_module(audit_module)

NOTICE = "این صفحه ترجمه ماشینی است."

EN_PAGE = """---
title: "AIEd Research Weekly Update #3"
issue: 3
created: "2026-11-07T08:00:00-05:00"
updated: "2026-11-07T08:00:00-05:00"
summary: "A summary."
status: published
type: newsletter
spotlight: [reflection]
---

An introduction with [a concept link](https://edtechdev.github.io/aied/concepts/).

## Where to start

- First bullet
- Second bullet with [a resource link](https://edtechdev.github.io/aied/resources/)

### By role

- A third bullet
"""


def localised_page(header_updated: bool = True, local_links: bool = True) -> str:
    """A Farsi twin of EN_PAGE, optionally missing `updated` or pointing at /fa/."""
    updated = 'updated: "2026-11-07T09:05:00-05:00"\n' if header_updated else ""
    prefix = "fa/" if local_links else ""
    return f"""---
title: "به‌روزرسانی هفتگی #3"
issue: 3
created: "2026-11-07T09:00:00-05:00"
{updated}summary: "یک خلاصه."
status: published
type: newsletter
spotlight: [reflection]
translation_of: "newsletters/2026-11-07"
source_updated: "2026-11-07T08:00:00-05:00"
translation_note: "{NOTICE}"
ai_assist:
  - model: test-model
    role: translation
    date: "2026-11-07"
    agent: test-agent
---

*{NOTICE}*

مقدمه با [پیوند مفهوم](https://edtechdev.github.io/aied/{prefix}concepts/).

## از کجا شروع کنیم

- مورد نخست
- مورد دوم با [پیوند منبع](https://edtechdev.github.io/aied/{prefix}resources/)

### بر حسب نقش

- مورد سوم
"""


class NewsletterAuditTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / "content" / "en" / "newsletters").mkdir(parents=True)
        (self.root / "content" / "fa" / "newsletters").mkdir(parents=True)
        (self.root / "content" / "en" / "newsletters" / "2026-11-07.md").write_text(
            EN_PAGE, encoding="utf-8"
        )
        self._cwd = Path.cwd()
        # audit() resolves its paths relative to the repository root.
        import os

        os.chdir(self.root)

    def tearDown(self) -> None:
        import os

        os.chdir(self._cwd)
        self.tmp.cleanup()

    def write_fa(self, text: str) -> None:
        (self.root / "content" / "fa" / "newsletters" / "2026-11-07.md").write_text(
            text, encoding="utf-8"
        )

    def problems(self) -> list[str]:
        return audit_module.audit(
            "content/fa/newsletters/2026-11-07.md",
            "content/en/newsletters/2026-11-07.md",
        )

    def test_clean_twin_passes(self) -> None:
        self.write_fa(localised_page())
        self.assertEqual(self.problems(), [])

    def test_locale_prefixed_links_are_not_missing_urls(self) -> None:
        """A twin may point at /fa/concepts/ where English points at /concepts/."""
        self.write_fa(localised_page(local_links=True))
        problems = self.problems()
        self.assertFalse(
            [p for p in problems if "URL" in p],
            f"locale-prefixed links were reported as URL drift: {problems}",
        )

    def test_missing_updated_falls_back_to_created(self) -> None:
        """Older translated issues carry `created` only and must not fail."""
        self.write_fa(localised_page(header_updated=False))
        problems = self.problems()
        self.assertFalse(
            [p for p in problems if "predate" in p],
            f"a page without `updated` was reported as predating its source: {problems}",
        )

    def test_dead_anchor_is_reported(self) -> None:
        page = localised_page().replace("## از کجا شروع کنیم", "## از کجا شروع می‌کنیم")
        page = page.replace("](https://edtechdev.github.io/aied/fa/concepts/)", "](#no-such-heading)")
        self.write_fa(page)
        problems = self.problems()
        self.assertTrue(
            [p for p in problems if "unresolved anchor" in p],
            f"a dead in-page anchor was not reported: {problems}",
        )


if __name__ == "__main__":
    unittest.main()

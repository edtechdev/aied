#!/usr/bin/env python3
"""Generate skills/INDEX.md from the skills' own frontmatter.

    python3 tooling/scripts/gen-skills-index.py          # write skills/INDEX.md
    python3 tooling/scripts/gen-skills-index.py --check   # exit 1 if the file is stale

The index groups skills by the stage of work they belong to, so a reader can see at
a glance which skill to load and which neighbours cover the same ground. A skill with
no matching group lands under "Other" rather than being dropped, so a new skill is
never invisible just because the grouping table was not updated.
"""
import glob
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(REPO, "skills", "INDEX.md")

# Ordered (heading, intro, prefixes) — the first matching prefix wins.
GROUPS = [
    ("Start here",
     "The end-to-end playbook for wiki work.",
     ["tooling"]),
    ("Sources and intake",
     "Bringing a paper, report or PDF into the corpus, and proving it is new.",
     ["paper-batch-ingestion", "pdf-source-identification", "incoming-batch-dedupe", "chat-delivered-source-intake",
      "web-report-ingestion", "review-paper-ingestion", "adjacent-research-ingestion", "non-empirical-source-ingest",
      "publisher-fulltext-acquisition", "wiki-source-acquisition", "browser-mediated-download",
      "source-document-verification", "source-metadata-verification", "source-credibility-gate",
      "source-batch-credibility-triage", "source-brief-extraction", "source-defect-propagation",
      "scholarly-discovery-recall", "corpus-identifier-backfill", "preprint-to-publication-update",
      "open-access-verification", "published-title-verification", "batch-intake-reconciliation",
      "ingest-input-reconciliation", "ingest-gate-defect-checklist", "wiki-backlog-audit"]),
    ("Article pages",
     "Writing, installing and auditing one page per source.",
     ["wiki-article-page-skeleton", "wiki-article-quality", "wiki-article-deletion", "draft-install-verification",
      "delegated-draft-normalization", "practitioner-summary-writing", "quantitative-summary-sweep",
      "batch-prose-rewrite", "page-draft-review", "audit-", "wiki-citation-format", "article-install-gate-checklist",
      "published-artifact-retraction", "wiki-consolidate-duplicate-pages", "wiki-page-deepening",
      "wiki-batch-fulltext-enrichment", "wiki-editorial-conventions", "wiki-media-wiring",
      "wiki-recent-article-audit", "contested-theory-caveat"]),
    ("Concept pages: design, screening, weaving",
     "Deciding what a source changes, and changing it without cataloguing.",
     ["concept-", "wiki-concept-", "connected-list-facet-migration", "wiki-connected-sections", "wiki-batch-primary-weaves",
      "wiki-batch-concept-integration", "discipline-evidence-audit", "corpus-taxonomy-refinement",
      "taxonomy-refinement", "wiki-taxonomy-reorganization", "wiki-page-kind-curation"]),
    ("Links and prose sweeps",
     "Adding, retargeting and verifying inline links across a corpus.",
     ["wiki-inline-links", "wiki-link-", "screened-link-sweep", "link-layer-closeout", "inline-link-change-closeout",
      "slug-retirement-link-migration", "wiki-page-rename", "corpus-text-sweep-safety", "corpus-op-set-application",
      "corpus-edit-integrity", "moved-prose-gate-repair", "long-page-section-rebuild", "page-body-transplant"]),
    ("Gates and gate repair",
     "Reading a gate's verdict, repairing the defect, and knowing which gate is which.",
     ["gate-", "wiki-gate-suite-triage", "wiki-page-prose-gates", "wiki-concept-gate-repair", "wiki-ingest-gate-decisions",
      "wiki-typed-facet-repair", "facet-change-locale-propagation", "frontmatter-batch-edit-safety",
      "structured-record-integrity", "yaml-record-maintenance", "corpus-claim-verification", "wiki-review-verdicts", "wiki-ingest-verification"]),
    ("Translation and parity",
     "Auditing, porting, installing and proving translated twins.",
     ["translation-", "locale-", "parity-", "twin-", "translated-", "corpus-translation-sweep", "stale-translation-triage",
      "new-page-translation", "cjk-script-editions", "wiki-gloss-translation", "sidebar-group-and-label-localization",
      "content-page-locale-refresh", "copy-module-translation-refresh", "new-locale-onboarding", "locale-onboarding",
      "translation-apply-integrity", "translation-sweep-campaign", "staged-translation-gates",
      "wiki-multilingual-weave-closeout"]),
    ("Offline editions",
     "Building, publishing and verifying EPUB, PDF and llms exports.",
     ["offline-", "wiki-epub-export", "new-locale-offline-edition", "asset-format-onboarding", "llms-text-exports",
      "derived-artifact-fidelity", "derived-artifact-lifecycle", "published-edition-currency", "large-site-build"]),
    ("Newsletter and digest",
     "Drafting, revising, localizing and shipping a recurring issue.",
     ["newsletter-", "digest-"]),
    ("Site, build and frontend",
     "Astro routes, feeds, rendering and the pre-push build.",
     ["astro-", "wiki-astro-frontend", "wiki-site-quality", "static-site-feed-authoring", "rss-feeds",
      "rendered-page-verification", "pre-build-tree-probes", "localized-build-verification", "ci-build-artifact-reuse",
      "build-and-artifact-permission", "preview-and-push-gate", "sveltia-cms", "app-gallery-cards"]),
    ("Resources and FAQ pages",
     "Curated tool pages and the answer-shaped pages built from them.",
     ["wiki-resource-pages", "resource-", "multi-product-resource-page", "resource-index-page",
      "wiki-faq-pages", "kb-faq-page-editorial", "multi-audience-faq-page", "kb-answer-presentation",
      "kb-question-answering", "kb-coverage-gap-audit", "sibling-page-differentiation",
      "external-site-claim-verification"]),
    ("Delegation and long runs",
     "Fan-out to subagents, staging, and unattended waves.",
     ["delegated-", "delegation-", "subagent-", "fanout-", "dynamic-workflow", "unattended-", "batch-draft-briefs",
      "wiki-ingest-orchestration", "wiki-ingest-batch-closeout", "wiki-batch-ingestion-qa", "autonomous-ai-agents"]),
    ("Shipping, provenance and repo hygiene",
     "Committing, pushing, disclosing AI use, and keeping the public repo clean.",
     ["repo-push-authorization", "committed-range-push-verification", "wiki-change-closeout", "wiki-content-change-delivery",
      "wiki-timestamp-integrity", "ai-content-provenance", "evidence-context-provenance", "public-repo-",
      "git-", "concurrent-git-worktree-safety", "hermes-memory-providers", "collective-wisdom-install",
      "skill-mirror-maintenance", "rule-enforcement-gates", "convention-"]),
]


def read_skill(path):
    t = open(path, encoding="utf-8", errors="ignore").read()
    m = re.search(r"^description:\s*(.+)$", t, flags=re.M)
    desc = m.group(1).strip().strip('"').strip("'") if m else "(no description)"
    name = os.path.basename(os.path.dirname(path))
    return name, desc


def build():
    skills = []
    for p in glob.glob(os.path.join(REPO, "skills", "research", "*", "SKILL.md")):
        skills.append(read_skill(p))
    if os.path.exists(os.path.join(REPO, "tooling", "SKILL.md")):
        skills.append(("tooling", read_skill(os.path.join(REPO, "tooling", "SKILL.md"))[1]))
    skills.sort()

    used = set()
    lines = ["# Skill index", "",
             f"{len(skills)} skills, generated by `tooling/scripts/gen-skills-index.py` from each skill's own",
             "frontmatter. Re-run it after adding, renaming or retiring a skill.", ""]
    for heading, intro, prefixes in GROUPS:
        rows = []
        for name, desc in skills:
            if name in used:
                continue
            if any(name == p or name.startswith(p) for p in prefixes):
                rows.append((name, desc))
                used.add(name)
        if not rows:
            continue
        lines += [f"## {heading}", "", intro, ""]
        lines += [f"- **{n}** — {d}" for n, d in rows]
        lines.append("")
    rest = [(n, d) for n, d in skills if n not in used]
    if rest:
        lines += ["## Other", "", "Not yet assigned to a stage group; add a prefix to the table in the generator.", ""]
        lines += [f"- **{n}** — {d}" for n, d in rest]
        lines.append("")
    return "\n".join(lines)


def main() -> int:
    text = build()
    if "--check" in sys.argv:
        current = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
        if current != text:
            print("skills/INDEX.md is stale - run tooling/scripts/gen-skills-index.py")
            return 1
        print("OK - skills/INDEX.md is current")
        return 0
    open(OUT, "w", encoding="utf-8").write(text)
    print(f"wrote skills/INDEX.md ({len(text.splitlines())} lines)")
    return 0


if __name__ == "__main__":
    sys.exit(main())

---
name: preprint-to-publication-update
description: "Use when a KB source's publication status changes."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [wiki, publication-lifecycle, version-of-record, article-page, gates]
    related_skills: [wiki-page-deepening, wiki-citation-format, source-document-verification, wiki-inline-links, research-wiki]
---

# Preprint → Version of Record / Source Status Changes

When a source already in the knowledge base gets published — preprint to journal article, working paper to version of record — the existing page is out of date and the update is usually a rewrite, not a footnote. Journals retitle, reframe, add method detail the preprint omitted and force limitations into plain language. The same lifecycle rules cover a source that becomes unavailable, is withdrawn, or goes under review. `wiki-page-deepening` covers how to write depth; this skill covers the publication *lifecycle* and the mechanical gates a rewritten article page trips.

## First check whether there is a newer version or a published version

When asked whether a preprint has been updated or published elsewhere, verify the record rather than relying on a search mention. Query Crossref by bibliographic title: OSF versioned preprints register each version as its own `posted-content` DOI (`..._v1`, `_v2`, `_v3`), so one query returns the version chain and its dates; check the author's ORCID Works list as the second source. Then search the exact title for a journal version. A webinar, blog post, policy citation or news story is not a new version. If the DOI and version are unchanged, leave the body unchanged and say so; at most update the citation to the versioned DOI and add the version label, and do not manufacture an update. If the record itself has changed, follow the section below.

## First decide which update this is: rewrite or record

Hash the newly served PDF against `pdf-sources/<slug>.pdf` before writing anything. Byte-identical
means the publication event changed the record, not the text — a conference acceptance recorded as an
arXiv comment, an accepted-at line, a proceedings name — and rewriting a correct body against identical
text only risks contradicting statistics it already reports right. Run the section below instead of the
Procedure.

## Acceptance-only update (identical text)

1. **Find the page by identifier first.** Search the corpus for the arXiv id and the title; a hit under a
   different slug is the same source. Update that page — never create a second one for the accepted version.
2. **Edit only the lifecycle fields:** `venue` to the house-style string for that series (copy how sibling
   papers render it, e.g. `LAK27: 17th International Learning Analytics and Knowledge Conference`),
   `published` to the conference year, and the Citation to the proceedings with the arXiv id kept as
   provenance rather than as the venue.
3. **Add an `ai_assist` revision entry** for the metadata edit; the disclosure gate is what notices a
   recently touched page whose record did not grow.
4. **Run only the metadata gates:** citation attribution and AI disclosure. Body-shape, length, US-English
   and facet checks are no-ops when no prose moved — say in the commit that the body is unchanged and why,
   so a later reader does not go looking for a rewrite that never happened.
5. **Do not re-screen the weaves.** A changed argument re-opens the concept list; a changed venue line
   does not.

## A re-sent publisher PDF is not a hash match

Hashing the newly served file against `pdf-sources/<slug>.pdf` answers "did the bytes change", which is
the wrong question when the corpus copy was never the publisher's file — a chat upload, a preprint
server copy or a text extraction all differ from the version of record while describing the same study.
Decide by identifier instead: grep the corpus for the DOI, and if a page already carries it, check that
the page's own reported statistics appear in the new PDF (paired means, test statistics, usability
scores, sample size). Matching numbers mean one study and one page; do not draft a second.

The delta is then usually the Citation line and nothing else — volume, page range, publication date. Fix
that line, add the `ai_assist` revision entry, bump `updated`, and say in the report that the body was
verified against the new PDF and left unchanged. Diverging numbers are the signal to run the Procedure
as a rewrite.

## Source withdrawn, unavailable, or under review

When the page's source link dies or the record says the paper is under review, do not rewrite the findings from memory and do not silently leave a dead citation.

1. **Verify the status from the host, then search for a public explanation.** A removed SSRN abstract returns HTTP 410 and the text "This paper is under review or has been removed from SSRN at the request of the author, SSRN, or the rights holder." A 403 from another host (CEPR and some publishers) is a bot block, not proof that the paper was withdrawn; confirm via search results, a mirrored landing page, or a reliable archive. Search news, indexes and author pages for the reason and outcome. Report only what is public; "under review" is not the same as a named re-review process or a retraction finding.
2. **Find surviving versions and verify them.** Check the authors' other working-paper series, conference archive, an op-ed or summary by the authors, and the publisher page. Require a `%PDF` magic header for any PDF mirror. Update the article's Citation title link to a stable official version if the original link is dead, and note the earlier version's identifier in the citation, where it is safe from the numeric-claims gate.
3. **Add a dated availability note immediately after the synthesis.** Say the paper is unavailable and under review, name the remaining versions, and define the asterisk convention: an asterisk (`*`) after a mention elsewhere on the site marks it unavailable. Do not put a paper number or other identifier in the body note unless it appears verbatim in the raw source — `verify-number-grounding.py --changed` checks note prose too and will flag an identifier that exists only in the citation/meta layer.
4. **Asterisk every mention, not only English pages.** Follow wikilinks across all content collections and locales. Put the `*` inside the wikilink label, before the closing `]]`, preserving the existing display text (`[[slug|label*]]`); do not touch `connected_articles` frontmatter lists, plain-text titles, or the article's own title. Count and assert every occurrence after the rewrite. Bump `updated` on the English concept/FAQ pages whose prose changed, add the article's `ai_assist` revision entry, and run the changed-page gate suite.

## Procedure

1. **Get the version of record yourself.** When the article is open access, download the publisher PDF rather than waiting for one the user says is coming — Springer serves `https://link.springer.com/content/pdf/<doi>.pdf`. The landing page (`https://link.springer.com/article/<doi>`) carries the abstract, volume, article number, received/accepted/published dates and the journal's own "Cite this article" line; take the citation from that block, not from the preprint.
2. **Confirm the DOI resolves** before citing it: `curl -sI -L -o /dev/null -w '%{http_code} %{url_effective}\n' https://doi.org/<doi>`. A 200 landing on the right article settles it; a publisher 403 is a bot-block, not evidence the DOI is wrong.
3. **Copy the PDF to `pdf-sources/<slug>.pdf` BEFORE extracting**, then save the text to `raw/papers/<slug>.md`. That gitignored folder is the only durable copy; the chat document cache rotates within days while the raw text is derived. Strip repeated running headers and footers (they pollute grep, quotation and any embedding pass), keep the DOI and the preprint URL as provenance, record a fresh sha256.
4. **Rewrite the page against the published text.** Expect the title to change and the framing to shift; take the new title verbatim into frontmatter and the Citation, and say in prose that it supersedes the preprint when readers may have seen it. The published abstract is usually a better basis for the synthesis block than the preprint's.
5. **Keep the slug.** It is the URL and every `[[wikilink]]` target in the corpus. Rename only alongside a redirect entry in `src/data/articleRedirects.ts`.
6. **Add the method detail the preprint lacked** — reliability statistics, the search protocol, sample selection, the reviewer-pressured limitations. This is where the rewrite earns its keep over the abstract.
7. **Re-screen the concept weaves.** A changed argument changes which concepts the page speaks to: re-run the delete test on the new findings and record the outcome in `concept-screen.yaml` (see `concept-weave-screening`).
8. **Update the Citation to APA with the journal venue** and the DOI as the title hyperlink (see `wiki-citation-format`). A published paper must not keep pointing at arXiv.

## Gates a rewritten article page trips

Run these scoped to the slug; each costs seconds and each has a one-line fix.

```bash
python3 tooling/scripts/audit-article-sections.py | grep -A3 '<slug>'
python3 tooling/scripts/check-us-english.py
python3 tooling/scripts/check-ai-disclosure.py
python3 tooling/scripts/validate-facets.py
python3 tooling/scripts/check-citation-attribution.py
```

- **Body 750–2,000 words, `## What this means for practice` 3–5 bullets, `## Limitations` 2–6.** Read the limits from `wiki.config.yaml` → `article:` rather than quoting them. A page can pass every content review and still fail on seven limitation bullets — merge two that share a threat to validity instead of dropping one.
- **US spelling in body prose only.** British forms arrive with source terminology (`behavioural`, `programme`, `licence`) and must be respelled in prose, while the Citation, quoted titles and quoted participant text reproduce the published record verbatim.
- **`ai_assist` must name the currently registered model id, version suffix included.** A superseded id fails the disclosure gate even though `site.config.json` lists it; read `aiDisclosure.models` for the id in force.
- **The gate suite is permission-gated.** `python3 tooling/scripts/run-gates.py` and `npm run verify` are not run on your own judgment: name the gates and what each checks, then wait for approval on that run. The scoped scripts above are the part you run yourself.

## Build and commit

- **`npm run build` needs more heap than the default.** `astro check` plus a ~10k-page build aborts with a V8 heap error (`Aborted (core dumped)`) partway through. Use `NODE_OPTIONS="--max-old-space-size=8192" npm run build` and allow ~15 minutes. Redirect to a log, but read the exit status from the process session rather than the log — `cmd > log 2>&1; echo EXIT=$?` writes the status to stdout.
- **Verify in `dist/`, not in the log.** Check the rendered `<title>` of the rewritten page and confirm each woven concept page's HTML contains the slug; a build that exits 0 with a missing link means the weave landed in the wrong file.
- **Commit with `tooling/ai-commit.sh -F <message-file> --model <id> --role drafting --role revision`.** Roles are a closed set and one of them contains a literal space (`link classification`); a hyphenated spelling is rejected. The repo's own local git config supplies the author identity and the `AI-Model`/`AI-Role`/`AI-Agent` trailers carry the AI disclosure. Never push without explicit per-occurrence approval.

## Pitfalls

- **Search the identifier and the title before writing a page, on every ingest, published or not.** A
  published version of an ingested preprint will pass a DOI-only dedupe: the existing page carries the
  *preprint* DOI, so `check-ingested.py <journal-doi>` reports NEW. Grep the normalized title (a
  distinctive phrase plus first author is enough) across `content/en/articles/` and the concept pages'
  `connected_articles`; a hit under another slug means run this procedure on that page, not draft a
  second one. The same check catches a page filed under a working title that does not match the new one.
- **When the published author list differs from the preprint's, fix the display labels too.** Concept
  pages that linked the old page as `[[slug|OldSurname]]` keep the stale author label after the metadata
  update; grep the corpus for the old label and update those links, then bump `updated` on each
  touched concept page.
- **Do not patch the preprint text and call it updated.** Title, framing and reported statistics all move; a diff against the preprint copy produces a page that contradicts its own citation.
- **Do not rename the slug to match the new title.** Inbound wikilinks and the published URL break silently, with no build error to catch it.
- **Do not treat an open-access article as paywalled because the landing page is heavy to scrape.** Fetch the PDF URL directly before deciding the full text is unavailable.

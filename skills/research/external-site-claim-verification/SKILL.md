---
name: external-site-claim-verification
description: "Use when a page describes an external tool, library or site."
category: research
---

# Verifying claims about an external site

A resource or comparison page asserts things about someone else's website: what it covers, what it
costs, whether its sources are linked, who runs it. Those assertions age badly and are usually
written from a homepage that flatters itself. This skill is how to check them in the session that
writes them, so the page can be trusted without a second visit.

Apply it whenever a page states a fact about another site — not only resource pages. The rules below
are about evidence, not about markdown.

## What to fetch, in order

1. **The landing page.** Vocabulary, headline counts, structure.
2. **The secondary pages the site hides terms in.** Pricing, FAQ, terms, privacy, docs, about/team.
   Access level, license and operator are almost never on the landing page: a site can say "free" in
the hero and require an account two clicks later. One session found a lesson library that only
reveals "log in with a free account" on an individual lesson page, and a wallet product whose
license lives only in the repo's README.
3. **The raw README for code** (`raw.githubusercontent.com/<org>/<repo>/main/README.md`), never the
   rendered GitHub page. The README carries the license line, the runtime dependency notes and the
   maintainer's own framing of what the project is.
4. **The docs index** (`llms.txt`, `/docs`, a GitBook sidebar). It tells you what the product thinks
   its parts are, which is what a body section needs.

Redirects matter: many marketing sites send every guessed path (`/about`, `/faq`, `/terms`) to the
home page, so "the page loaded" is not evidence that the page you asked for exists. Compare the
final URL and the title before trusting the content.

## Sampling instead of trusting a claim

When the claim is distributional — "includes older papers", "includes paywalled work", "does not
link its sources", "covers N topics" — sample and report the sample. A seeded random draw from the
site's own index is enough, and it is defensible in a way that one example is not.

```python
import re, random, urllib.request

def get(u):
    r = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (research sample)"})
    with urllib.request.urlopen(r, timeout=30) as f:
        return f.read().decode("utf-8", "ignore")

arts = [u for u in re.findall(r"<loc>(.*?)</loc>", get(url + "/sitemap.xml")) if "/article/" in u]
random.seed(11)                      # a fixed seed makes the check repeatable
for u in random.sample(arts, 12):
    html = get(u)
    text = re.sub(r"<[^>]+>", " ", re.sub(r"<script.*?</script>", " ", html, flags=re.S))
    linked = re.search(r'<a[^>]+href="https?://(?:dx\.)?doi\.org', html)
    # read the fields you will cite, not the whole page
```

Then state the sample in the page: "twelve randomly sampled summaries spanned 2015 to 2026", not
"the site covers older work". A reader can check a sample; they cannot check a vibe.

Two specifics that decide most such claims:

- **A printed URL is not a link.** Check for an anchor element (`href` to the DOI/publisher), not for
the DOI string in the text. Pages routinely print `Article URL: https://doi.org/...` with no `href`
at all, while the footer promises a link to every paper — that discrepancy is worth naming.
- **Filters reveal categories the marketing hides.** A filter labeled "abstract-only" or "full text
  only" is the site admitting it summarises papers it cannot serve; treat its presence as evidence
  about coverage.

## Auditing a batch for free artifacts

When asked which tools, benchmarks, datasets, or models mentioned in recent articles are freely available:

- **Mine the archived raw body before `REFERENCES`, not the article page or bibliography.** Article pages rarely carry tool links, while the raw body holds the authors' own availability note; the reference list is noisy with unrelated citation URLs. Search case-insensitively for `github`, `huggingface`, `gitlab`, `osf.io`, `zenodo`, `figshare`, `kaggle`, and availability phrases (`we release`, `available here`, `code is available`).
- **Normalise wrapped links before extracting them.** PDF extraction splits paths across lines and hyphenates words (`https://github.\ncom/...`, `github.com/...` with no scheme). Join line breaks and repair hyphen-newline splits first; also try the HTML/abstract page or a title search when the PDF says "available here" because `pdftotext` drops the hyperlink target entirely.
- **HTTP 200 is not evidence that an artifact is usable.** A GitHub repository can contain only a README with "will be added after acceptance". Fetch `raw.githubusercontent.com/<org>/<repo>/main/README.md` and `api.github.com/repos/<org>/<repo>/contents` to check that code, data, or notebooks are actually present. A README-only placeholder, a repository returning 404, and a paper saying "we will release" are not free artifacts; list them separately as not yet available.
- **Code is not the dataset.** A repository can carry runnable code while its README states that the paper's datasets or checkpoints are not bundled; read the data/download section and report code-only separately from a free benchmark or dataset. Conversely, a repo root with no data directory can still release data as a GitHub Release asset or through a linked Hugging Face collection; follow those README links before calling the repository code-only.
- **Check access gating on Hugging Face and dataset archives.** A model or dataset page can return 200 to a browser but 401/403 anonymously (gated or login-only). Verify the exact download target anonymously, and note whether a dataset is public, gated, non-commercial, or requires a request.
- **Report free, trial, and commercial separately.** A free trial credit is not a free tool; a paid product with a free tier is not open source. Say what a license permits and what the user must pay or accept, rather than repeating a homepage's "free" claim. Do not infer open availability from a paper calling its artifact "open-source" without checking the repository and license.
- **Keep the reading scope explicit.** For a batch, scan every recent article's raw body, but report only artifacts with a verified working link; list dead/placeholder links and named-but-unreleased artifacts separately so the user can decide whether to follow up.

## Who is behind it

Search for the product name plus a likely operator before writing "maintained by X". A CV page, a
university news item or a conference speaker bio usually settles it, and it also surfaces the
biases worth disclosing: a developer whose digest includes a summary of their own paper, a vendor
whose benchmark table compares its own products.

## Writing what you found

- Attribute quantities to the source in the sentence: "reports 2,608 papers read", "the homepage
  claims a link to every original paper". Never restate a vendor figure as fact.
- Put the discrepancy in the caveats, not in the lede: what the site does well is the lede, what it
  overstates is the note.
- When the page compares the resource with this library, `check-self-reference.py` will reject
  `this page`, `this site`, `the wiki`, `this knowledge base`, `the corpus` and their `the …` forms.
  Name the library in the third person ("the AI Ed pages at edtechdev.github.io/aied", "the paired
  site") and write the comparison as an outside observer describing two libraries.
- Timestamps in the frontmatter come from the clock, never a guess: `date` first, then stamp
  `created`/`updated`. A stamp in the future fails `check-created-dates.py` against the commit that
  added the file.

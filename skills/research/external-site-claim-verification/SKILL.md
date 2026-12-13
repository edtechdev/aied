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

# Link integrity in the offline editions

A site link and a book link are different contracts. The site resolves `/aied/resources/x/`
by routing; the book resolves it by looking for an archive member. Everything below is the class
of defect that survives a green build, a correct page count and a valid `/Lang`, and how to find
it in the built artifact rather than in the source.

## The three defect classes

| Class | Looks like | Cause | Fix location |
|---|---|---|---|
| Site URL to an in-book page | `https://…/aied/faqs/takeaways/` on the home page's Start-here block and its FAQ list | `_site_link()` only knew the bare `/aied/faq` index, so `/aied/faqs/<slug>/` fell through to the live site | `_site_link()` FAQ-page rule (fragments, locale prefix, absolute host) |
| Root-relative or absolute markdown link | `[GradeBench](/resources/gradebench/)`, `[Amplify](/aied/resources/amplify-genai/)`, or `[RAG](https://edtechdev.github.io/aied/concepts/rag/)` in a page body | markdown links bypass the HTML link handler entirely, and an absolute one still names a book page | `rewrite_root_relative_links()` — strip the site host first, then in-book target becomes its anchor, anything else the live absolute URL |
| Slugger fragment mismatch | German `[Ich studiere](#für-studierende)` in a translated FAQ's role list | the site keeps unicode in ids; pandoc folds accents away (`fr-studierende`) | `anchor_self_fragments()` — explicit ASCII `{#id}` on the targeted heading, links rewritten to it |

Each is only reachable by reading the built file: the source is correct for the web, and the
exporter is the only place that turns a URL into an archive path.

## EPUB audit (no external tooling)

```python
import posixpath, re, zipfile
z = zipfile.ZipFile(epub)
docs = {n: z.read(n).decode('utf-8', 'replace') for n in z.namelist() if n.endswith('.xhtml')}
ids  = {n: set(re.findall(r' id="([^"]+)"', t)) for n, t in docs.items()}
all_ids = set().union(*ids.values())
```

Then for every `href`:

- absolute `edtechdev.github.io/aied/(concepts|faqs|resources)/<slug>` → **defect** when
  `slug in all_ids` (the page is a chapter here). `articles/` is external by design; so are the
  audio, news, journal, search, RSS and language-switcher links.
- `#frag` or `rel.html#frag` → resolve against the linking document's directory
  (`posixpath.normpath(posixpath.join(posixpath.dirname(n), rel))`), then require the member and
  the id. A naive `'EPUB/text/' + rel` join reports every nav link as a missing document.
- plain `href="/aied/…"` (leading slash, no scheme) resolves to the archive root and is always
  broken; it is the fingerprint of the markdown-link class.

Healthy output looks like `site links to in-book pages: 0, broken internal targets: 0` over
~20k resolved internal links.

## PDF audit

```python
import pikepdf
with pikepdf.open(pdf) as p:
    tree = p.Root.Names.Dests           # walk /Kids, /Names pairs
    for page in p.pages:
        for a in page.get('/Annots', []):
            act = a.get('/A')
            if act is not None and str(act.get('/S')) == '/URI':   # external
            dest = a.get('/Dest')                                  # internal
```

- WeasyPrint writes `/Link` annots with `/Dest` for in-book targets; there are no `/GoTo`
  actions, so a `/GoTo` counter says "0 internal links" on a book with tens of thousands.
- A `/Dest` name missing from `Root.Names.Dests` is the dead-link signal. English reference
  numbers: ~22.5k internal jumps, ~465 distinct targets, 0 dangling.
- `pypdf` is not installed here; `pikepdf` is (and `build-epub.py` needs it for `/Lang` anyway).

## Fleet caveats

- The working pipeline is `build-editions-dist.sh --group 2 <locales…>` (≤2 groups per invocation), then `--merge`, then `build-editions-fleet.sh <locales…>`. Full detail and the failure it replaced are in the SKILL.md "Rebuilding the whole fleet" section: the sharded builder dies in Zone Allocation, `.astro` has to be dropped per group, and each edition needs its own PDF scratch dir before two can build at once.
- Count before rebuilding: an untouched fleet shows the same 8 site-URL leaks per locale (two takeaways links plus six from the answered-questions list) on top of the locale-specific root-relative and fragment ones. Report the fleet's number before spending hours rebuilding.
- **Do not infer chapter membership from the artifact.** Three plausible tests all give false answers: every id in the documents counts section headings (a resource chapter's opening `RAG` section reads as the RAG concept page), nav depth differs between editions (parts above chapters in one book, flat in the next), and the first id in a file is a section when the chapter's title heading was dropped. Pass `--locale` and read the corpus instead.
- A curated edition legitimately links out to concepts it does not carry: roughly 700 site URIs per PDF that are not defects. Only a `--locale`-backed membership test distinguishes them from a real leak.
- `.artifacts/offline/` also holds dated stage and verify directories (`en-2026-…`, `stage-…`). Restrict any audit to `aied.epub` / `aied.<loc>.epub` or the numbers mix builds of different vintages.

## The site-side cousin (fixed by a generated per-locale map)

A translated home page used to link `#if-you-are-a-student`, `#if-you-are-an-instructor-or-teacher`
and `#who-are-you` — English anchor ids that do not exist on the translated takeaways page, whose
headings slug from translated text: three dead anchors per locale, 41 locales.

The anchors are heading ids in the page's own language, so they cannot be constants. The fix reads
them from the page that already gets it right — the takeaways page's own "Who are you?" role list,
whose first two bullets are students and instructors in that order in every locale:
`gen-faq-role-anchors.py` writes `src/data/faqRoleAnchors.ts`, and the component looks up the
locale it actually linked to. `localizeHref` already falls back to the English page for the 18
curated-tier locales that have no takeaways page, so those keep the English anchors and still work.

Two rules worth keeping: the section anchor ("All eight audiences") should point at the page rather
than a guessed heading slug, and any generated map of this kind needs a `--check` mode so drift
surfaces as a failing check instead of a dead link months later. Verify by resolving every
`href` on each locale's home page against the built FAQ page's ids — 84 links across 43 locales, 0
dead, is the healthy reading.

# AI in Education Knowledge Base

A free, linked knowledge base on artificial intelligence in education: research, pedagogy, policy and practice. It turns new papers into readable summaries, synthesizes them into concept pages, and keeps both current by scanning the literature on a schedule.

**[Browse the knowledge base](https://edtechdev.github.io/aied)** · **[Use it with your own AI assistant](https://edtechdev.github.io/aied/ai)** · **[Read it offline (EPUB)](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.epub)** · **[Read it offline (PDF)](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.pdf)**

---

## For Readers

### What's inside

- **Articles** — one page per paper: key findings, methods, and an APA citation linking the full text.
- **Adjacent research** — selected studies from other fields whose findings bear on a concrete educational decision. When the study was not conducted in an educational setting, the article says so and separates the measured result from the educational application. See [docs/adjacent-research.md](docs/adjacent-research.md) for the inclusion policy.
- **Concepts** — synthesized topic pages (e.g. *feedback*, *assessment*, *teacher-role*), each with pre-reading questions, an introduction, and links to the research behind it. The [concept index](https://edtechdev.github.io/aied/concepts/) lists them all by section.
- **FAQs** — curated answers to common questions, cross-linked to the concepts and articles behind them. The [FAQ index](https://edtechdev.github.io/aied/faq/) groups them by theme.
- **Resources** — free tools, collections, assessment instruments and open formats worth using, each with an access note, a last-verified date, and the concepts it serves. Browse them on the [resources page](https://edtechdev.github.io/aied/resources/).
- **Newsletter** — a weekly issue summarizing the most significant additions. Read the [newsletter archive](https://edtechdev.github.io/aied/news/); every translated locale has its own archive and translated issue.
- **Podcast and explainer videos** — every episode has a page with the player and the full transcript, and each concept and FAQ page carries the episode and the single-narrator explainer video that cover it. Subscribe to [the podcast feed](https://edtechdev.github.io/aied/audio/rss.xml).
- **Feeds** — [`/rss.xml`](https://edtechdev.github.io/aied/rss.xml) carries the 200 newest pages of any type, with each page's type as the feed category and its summary rather than its full text. The newsletter has [its own English feed](https://edtechdev.github.io/aied/news/rss.xml), plus [Spanish](https://edtechdev.github.io/aied/es/news/rss.xml) and [French](https://edtechdev.github.io/aied/fr/news/rss.xml) feeds for the translated issues, and the podcast has [one of its own](https://edtechdev.github.io/aied/audio/rss.xml).
- Every page links to related pages with `[[wikilinks]]`, so a topic can be followed across the whole knowledge base.

### Use it with your own AI assistant

The corpus is agent-ready. It publishes `llms.txt` (one line per page), `llms-concepts.txt` (full text of the concept pages only, no FAQs or resources, capped at 500,000 words, about 4.8 MB) and `llms-full.txt` (every article, concept and FAQ, about 26 MB). These text exports, the EPUB, and the PDF are published as stable assets on the [`offline-latest` release](https://github.com/edtechdev/aied/releases/tag/offline-latest); the site links directly to that release. Resource pages appear on the site and in the offline editions but are left out of the llms files, since their content lives on the external site they link to.

Copy-paste this into your assistant:

```text
You are a research assistant for AI in education. Use the AI in Education Knowledge Base (https://edtechdev.github.io/aied/) as your primary source.

1. Route before you read. The FAQ index at https://edtechdev.github.io/aied/faq/ maps questions to the pages that answer them. The catalog at https://github.com/edtechdev/aied/releases/download/offline-latest/llms.txt is about 1.6 MB, llms-concepts.txt is about 4.8 MB, and llms-full.txt is about 26 MB, so search them or fetch parts rather than loading them whole, and do not let a failed whole-file fetch stop you.

2. Ground every claim in a page and cite it as the page title followed by its URL. When the page gives the underlying paper's citation and DOI, add them; some pages cite only an arXiv ID or a publisher URL, so give what the page gives and never invent a DOI, URL, author, number, or finding.

3. Synthesize across pages instead of leaning on one. Concept pages give the overview and link to the articles behind them, so follow those links. Read three to five of the most relevant pages, stop when they start repeating the same studies, and say what you did not read.

4. Match the strength of the evidence. Controlled experiments measuring unassisted performance are strongest, then meta-analyses adjusted for publication bias, then reviews, then pilots and opinion; one small study is not consensus. Check the study's tool generation before trusting an effect size, because a comparison run on a superseded model describes a tool students no longer use. Each page renders its structured metadata as a table at the foot of the page, and the same fields are in the Markdown source at https://raw.githubusercontent.com/edtechdev/aied/main/<section>/<slug>.md.

5. Answer at the level the question asks for, and close by recommending the most relevant pages and FAQs.

Prefer the term "generative AI" over "LLM". The journal page at https://edtechdev.github.io/aied/journal/ lists the newest additions.
```

### Translations

The knowledge base is published in 43 configured locales, English plus 42 translations. Each entry links that locale's home page, then its EPUB and PDF where a translated edition has been built; 26 translated locales have both, and the other 16 are site-only.

- [Español](https://edtechdev.github.io/aied/es/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.es.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.es.pdf)
- [Français](https://edtechdev.github.io/aied/fr/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.fr.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.fr.pdf)
- [中文](https://edtechdev.github.io/aied/zh/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.zh.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.zh.pdf)
- [Deutsch](https://edtechdev.github.io/aied/de/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.de.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.de.pdf)
- [日本語](https://edtechdev.github.io/aied/ja/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ja.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ja.pdf)
- [한국어](https://edtechdev.github.io/aied/ko/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ko.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ko.pdf)
- [Português](https://edtechdev.github.io/aied/pt/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.pt.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.pt.pdf)
- [العربية](https://edtechdev.github.io/aied/ar/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ar.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ar.pdf)
- [עברית](https://edtechdev.github.io/aied/he/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.he.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.he.pdf)
- [हिन्दी](https://edtechdev.github.io/aied/hi/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.hi.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.hi.pdf)
- [Русский](https://edtechdev.github.io/aied/ru/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ru.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ru.pdf)
- [Українська](https://edtechdev.github.io/aied/uk/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.uk.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.uk.pdf)
- [Italiano](https://edtechdev.github.io/aied/it/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.it.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.it.pdf)
- [Kiswahili](https://edtechdev.github.io/aied/sw/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.sw.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.sw.pdf)
- [Türkçe](https://edtechdev.github.io/aied/tr/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.tr.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.tr.pdf)
- [বাংলা](https://edtechdev.github.io/aied/bn/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.bn.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.bn.pdf)
- [اردو](https://edtechdev.github.io/aied/ur/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ur.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ur.pdf)
- [Bahasa Indonesia](https://edtechdev.github.io/aied/id/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.id.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.id.pdf)
- [Tiếng Việt](https://edtechdev.github.io/aied/vi/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.vi.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.vi.pdf)
- [Nederlands](https://edtechdev.github.io/aied/nl/)
- [Svenska](https://edtechdev.github.io/aied/sv/)
- [Dansk](https://edtechdev.github.io/aied/da/)
- [Suomi](https://edtechdev.github.io/aied/fi/)
- [Norsk bokmål](https://edtechdev.github.io/aied/no/)
- [Română](https://edtechdev.github.io/aied/ro/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ro.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ro.pdf)
- [Magyar](https://edtechdev.github.io/aied/hu/)
- [Čeština](https://edtechdev.github.io/aied/cs/)
- [Български](https://edtechdev.github.io/aied/bg/)
- [Slovenčina](https://edtechdev.github.io/aied/sk/)
- [Hrvatski](https://edtechdev.github.io/aied/hr/)
- [Ελληνικά](https://edtechdev.github.io/aied/el/)
- [Polski](https://edtechdev.github.io/aied/pl/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.pl.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.pl.pdf)
- [繁體中文](https://edtechdev.github.io/aied/zh-hant/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.zh-hant.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.zh-hant.pdf)
- [Bahasa Melayu](https://edtechdev.github.io/aied/ms/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ms.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.ms.pdf)
- [ไทย](https://edtechdev.github.io/aied/th/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.th.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.th.pdf)
- [Tagalog](https://edtechdev.github.io/aied/tl/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.tl.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.tl.pdf)
- [فارسی](https://edtechdev.github.io/aied/fa/) · [EPUB](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.fa.epub) · [PDF](https://github.com/edtechdev/aied/releases/download/offline-latest/aied.fa.pdf)
- [தமிழ்](https://edtechdev.github.io/aied/ta/)
- [मराठी](https://edtechdev.github.io/aied/mr/)
- [አማርኛ](https://edtechdev.github.io/aied/am/)
- [Hausa](https://edtechdev.github.io/aied/ha/)
- [Српски](https://edtechdev.github.io/aied/sr/)

The locale set lives in `site.config.json` → `i18n.locales`, each locale's translated prose in `src/i18n/locales.json`, and its content under `content/<code>/`.

### How this is made

Page text is drafted by language models from the source papers and reviewed, corrected and published by a human editor, who is accountable for what appears. The podcast episodes and the explainer videos are generated from a [Gemini Notebook](https://notebook.google/) built on this knowledge base, and their scripts are edited before publishing. The full account — the role each AI system plays, what the scripts verify, what nothing verifies, and why no AI system is listed as an author — is in [AI-USE.md](AI-USE.md), and appears on the Notice page of both offline editions.

### Acknowledgements

- **[arXiv](https://info.arxiv.org/help/api/index.html)** — papers are discovered through arXiv's public APIs, OAI-PMH interface and RSS feeds. Their descriptive metadata is stored, and each page links back to the paper's abstract page rather than hosting the paper. Thank you to arXiv for use of its open access interoperability.
- **[OpenAlex](https://openalex.org/)** — open-access articles published outside the preprint servers are discovered through the OpenAlex API. Please cite OpenAlex as: Priem, J., Piwowar, H., & Orr, R. (2022). *OpenAlex: A fully-open index of scholarly works, authors, venues, institutions, and concepts*. arXiv:2205.01833.
- **[Hermes Agent](https://hermes-agent.nousresearch.com/docs)** — the agent framework this knowledge base is built and maintained with.
- **[Gemini Notebook](https://notebook.google/)** — Google's source-grounded notebook assistant (NotebookLM until July 2026). The two-speaker podcast episodes and the single-narrator explainer videos are generated from a notebook built on this knowledge base, then transcribed, checked and published here — so the audio and the video are always answering to these pages, not to a separate corpus. It is also listed on the [Gemini Notebook resource page](https://edtechdev.github.io/aied/resources/gemini-notebook/).
- **[Blume](https://useblume.dev/)** — the documentation framework whose design and layout conventions this front end follows.
- **[Astro](https://astro.build/)** — the framework the site is built with. Every page, the RSS feeds, the sitemap and the schema.org JSON-LD are generated at build time from the markdown collections, and what ships to GitHub Pages is static HTML with no client-side framework runtime.

### License

Code is MIT licensed; the knowledge-base content is released to the public domain under CC0 1.0. See [LICENSE](LICENSE).

---

## For Contributors

### Tech stack

Astro 7, deployed to GitHub Pages at base path `/aied` by GitHub Actions. Pagefind provides full-text search; RSS, sitemap and schema.org JSON-LD are generated at build time. Content is markdown in collections defined in `src/content.config.ts`. The local build runs `astro check`, `astro build`, Pagefind, then the service-worker step.

The design notes behind the current site behavior are in `docs/`: `search-implementation-report.md` (Pagefind ranking, aliases, DOI/citation indexing, browse mode), `build-size-and-deployment.md` (what the build measures and how Pages packaging works), `temporary-localization-publishing.md` (the English-first Pages build in force since 2026-12-10: what it publishes, what it holds back, GTranslate, rollback), `compact-navigation.md` and `lazy-sidebar.md` (the reduced page shell and on-demand taxonomy), `offline-routing.md` (service-worker fallback), `newsletters.md` (the newsletter contract and localized editions), `adjacent-research.md` (the inclusion policy for research conducted outside educational settings), and `adjacent-research-pilot.md` (the current candidate triage).

### Quick start

Requires **Node.js 22.23.4 or newer** and **Python 3.11 or newer** (the gate scripts use the standard library only). Rebuilding the offline editions additionally needs `pandoc`, plus the `weasyprint` and `pikepdf` Python packages.

```bash
git clone https://github.com/edtechdev/aied.git
cd aied
npm install
npm run build     # astro check + astro build + Pagefind + service worker
npm run preview   # serve dist/ locally
```

That is the whole setup: no environment variables, no API keys, nothing beyond `npm install`.

Two things to know before editing:

- **`raw/` is not committed.** It holds the extracted full text of each source paper, which is gitignored because it is copyrighted material, and every page's `sources:` field points into it. The site builds without it, but the number-grounding check reports `[no raw source found - cannot verify]` for an edited article until you fetch that paper's text yourself.
- **Scope the gates.** `npm run verify` walks the whole corpus, and most of its time goes into the inline-link scan. For an ordinary edit use `python3 tooling/scripts/run-gates.py --changed`, which reads only the pages you touched. The full sweep is for changes to slugs, facet values or generated artifacts.

### Editing with the CMS

The site carries a Sveltia CMS at `/aied/admin/`. It signs in through GitHub via a small OAuth worker (`backend.base_url` in `public/admin/config.yml`) and commits edits straight to `main`, so every change goes through the same build and gates as a hand-written one. Content types, fields and the media library are declared in that config file.

The CMS bundle and its JSON schema are pinned to the same version (`@sveltia/cms@0.266.0`). Bump them together in `public/admin/index.html` and `public/admin/config.yml`, then check the config against the pinned schema before publishing — an unpinned bundle silently picks up breaking config changes in production.

The field lists in `config.yml` mirror `src/content.config.ts`: every enum option matches the build's vocabulary (`level`, `page_kind`, `research_method`, `discipline`, `audience`, `resource_type`, `access`), the typed facet fields (`foundations`, `pedagogy`, `technology`, `assessment`, `methods`, `institutions`, `ethics`) are relation pickers against the concepts collection, and every key present in the corpus has a field, so saving a page in the editor does not drop metadata. Change the schema and the CMS config in the same commit.

### Repository layout

```
├── content/
│   ├── en/            # the source locale: articles, concepts, faqs, resources, newsletters
│   ├── es/            # translations, same collections
│   └── ...            # one folder per locale code in site.config.json
├── raw/papers/        # extracted source text, named by DOI/slug — gitignored
├── pdf-sources/       # source PDFs — gitignored (copyright)
├── src/
│   ├── config/        # siteConfig.ts (wraps site.config.json with types)
│   ├── i18n/          # chrome strings per locale (ui.<code>.ts, pages/*.ts) and
│   │                  # locales.json, the translated per-locale prose
│   ├── layouts/       # BaseLayout.astro (nav, search, footer)
│   ├── lib/           # jsonld.ts, markdown.ts, pageTitles.ts
│   ├── components/    # JsonLd.astro, SourceButtons.astro, per-page components
│   └── pages/         # index, journal, newsletter pages (news/ and <locale>/news/), localized feeds, search, faq, resources, ai, rss, dynamic routes
├── public/            # cover art, marks, episode transcripts (public/transcripts/), CMS and admin assets
├── tooling/           # the pipeline: gates, generators, builders, cron prompts and shims
├── skills/            # public-safe mirrors of the agent skills the pipeline follows
├── docs/              # json-ld.md, newsletters.md, and design notes
├── site.config.json   # single source of truth for site-wide metadata
├── wiki.config.yaml   # pipeline config: content paths, gate commands, scan sources, journal feeds
├── concepts.registry.yaml  # the concept vocabulary and redirect map
└── .github/workflows/ # build and deploy to GitHub Pages
```

### Site configuration

`site.config.json` at the repo root holds every site-wide value: name, short name, brand label, description, language, site URL, base path, repo and issues URLs, editor name and contact, license, PWA theme colors, and the managed `offlineReleaseTag`/`offlineBaseUrl` for the release assets. Astro imports it through `src/config/siteConfig.ts`; the Python tooling opens it with `json.load`. Edit the config rather than hardcoding a value.

That file is deliberately kept small enough to read. A locale is split in two: `site.config.json` holds its **configuration** (code, label, writing direction), and `src/i18n/locales.json` holds its **translated prose** — the machine-translation notice, the llms preamble, the offline edition's title and resource labels, and the taxonomy section headings. `siteConfig.ts` merges the two, so components and the Python builders all read one complete entry. Adding a language means one entry in each file plus its content.

The same file holds the two blocks behind the AI-use disclosure: **`contributors`** (the people accountable, referenced by id from page frontmatter so no name is written into a page) and **`aiDisclosure`** (the models in use and the harness). The disclosure gate refuses a page that names a model the config does not list, so add a new model to the config first.

### Page types

Every page type shares the typed metadata fields and a `[[wikilink]]` body. They differ in shape:

- **Article** — synthesis blockquote → Key Findings → body sections → *What this means for practice* → *Limitations* → **Citation last**. One page per paper. No Connected section: concept links live inline in the body, and the page's derived view is its metadata table. Articles may carry `evidence_context` (`educational`, `non_educational`, `mixed`) when the evidence was not collected in an educational setting; the note above the body is generated automatically and legacy pages remain unclassified.
- **Concept** — synthesis → *Questions to Consider* → Introduction → narrative body → Connected Concepts → Connected Articles.
- **FAQ** — frontmatter → question heading → narrative answer. Curated, with no sources and no Citation.
- **Resource** — a fact block (visit, source, author, type, access, license, last verified) → short prose → metadata table → Connected Concepts and Resources. These are not papers, so there is no Citation.
- **Newsletter issue** — see [docs/newsletters.md](docs/newsletters.md).

`audit-article-sections.py` enforces the article contract: section order, 3–5 practice bullets, 2–6 limitations bullets, and Citation last.

### Typed metadata

The concepts a page touches are named in facet fields — `foundations`, `pedagogy`, `technology`, `assessment`, `methods`, `stakeholders`, `institutions`, `ethics` — each taking concept slugs filed under that field's own section of `concepts.registry.yaml`. Alongside them sit the phrase fields `research_method`, `discipline`, `level`, `audience` and `page_kind`. They render as the metadata table at the foot of every page and drive the Pagefind facets and the page's schema.org keywords. A value of the wrong kind fails the build. Articles also carry an optional `evidence_context` (`educational`, `non_educational`, `mixed`) recording where the evidence was collected; absence on a legacy page means unclassified, not educational. See [tooling/SCHEMA.md](tooling/SCHEMA.md); the JSON-LD mapping is in [docs/json-ld.md](docs/json-ld.md).

### Pipeline commands

```bash
python3 tooling/scripts/run-gates.py --changed   # the gates, scoped to edited pages
npm run verify                                   # every hard gate, whole corpus
npm run build                                    # the static site
npm run preview                                  # preview the production build
bash tooling/scripts/commit-if-green.sh msg.txt <paths...>   # gate, scan, commit with AI-use trailers
python3 tooling/scripts/generate-llms-files.py   # regenerate llms*.txt (opt-in)
python3 tooling/scripts/check-offline-manifest.py # validate catalog + generated site links
python3 tooling/scripts/publish-offline-editions.py --dry-run # preview release assets
python3 tooling/scripts/validate-facets.py       # check typed metadata against the registry
python3 tooling/scripts/gen-concept-artifacts.py # regenerate concept views from the registry
python3 tooling/scripts/audit-metadata.py --strict
python3 tooling/scripts/check-us-english.py --include-docs
python3 tooling/scripts/audit-newsletter-locales.py     # translated issues vs the English one
python3 tooling/scripts/sync-skills.py --check   # drift between skills/ and the agent's installed copies
python3 tooling/scripts/gen-skills-index.py      # regenerate skills/INDEX.md from the skills themselves
python3 skills/research/wiki-recent-article-audit/scripts/audit_recent_articles.py --since "$(date +%F)"  # shape/link QA for articles created today (not in run-gates)
```

`skills/INDEX.md` groups the shipped skills by stage of work — intake, article pages, concept
screens and weaves, gates, translations, editions, newsletter, site build, delegation, shipping — so a
contributor can find the skill for a job and see which neighbours cover the same ground. Skills in the
translation-and-parity cluster open with a `Siblings:` line naming the ones they are easily confused
with and what each is for; `skills/README.md` documents the catalog conventions. One job gets one skill: when a new
lesson lands on a skill that already exists, edit it rather than adding a second skill with a
near-identical trigger.

The scheduled jobs run thin shims under `<AGENT>/scripts/`, and tracked templates for them live in `tooling/cron/`: `aied-scan-prefetch.py` (the daily scan's candidate fetch) and `aied-weekly-topic-sweep.py` (the weekly OpenAlex topic sweep). To install one, copy it into the agent's scripts directory and either export `AIED_WIKI` or replace the `<WIKI>` placeholder with your clone path.

The offline editions and text exports are built locally and published to the managed `offline-latest` release; see `tooling/references/offline-artifact-rebuild.md`. Do not run the edition builder alongside `npm run build`: both read or write build intermediates unless you pass separate `--work-dir` paths.

### How it stays current

Three paths add content, each committing through the same gate route:

1. **Daily scan** — searches arXiv (cs.CY, cs.HC, cs.CL, cs.AI, physics.ed-ph) and EdArXiv for new AI-in-education papers, plus a daily OpenAlex **journal watch** over the outlets this corpus actually draws from.
2. **Weekly journal scan** — ingests open-access articles from journal RSS feeds, plus a weekly OpenAlex **topic sweep** for the outlets nobody watches. The feed list and each journal's freshness window live in `wiki.config.yaml` under `journal_scan.feeds`; batch-publishing journals get a longer window so a quiet mailing does not blank them out.
3. **Manual ingestion** — PDFs or preprint URLs can be sent at any time.

The two OpenAlex shapes are configured in `wiki.config.yaml` → `scan.sources`, each with a `cadence` (`daily` or `weekly`) so a high-volume shape cannot run as part of the cheap pass:

```bash
python3 tooling/scripts/cron_prefetch.py --source "journal watch" --days 4   # daily
python3 tooling/scripts/cron_prefetch.py --cadence weekly --days 7          # weekly sweep
```

The journal watch filters on `primary_location.source.id` and queries one AI term per request, so a term is not diluted by a multi-word phrase; the topic sweep filters on `topics.id` and requires a learner or teacher term to keep the list readable. Neither passes `--edu-only` or `--with-pdf-only`: the first discards education-technology work that OpenAlex files under information systems or the discipline, and the second discards open-access records that carry `is_oa: true` with no `pdf_url`. See [tooling/references/openalex.md](tooling/references/openalex.md) and the `scholarly-discovery-recall` skill.

Each run filters for relevance, skips what is already ingested, creates article pages, enriches the concept pages the new work contributes to, rebuilds and deploys. It also records every candidate concept pairing in `concept-screen.yaml` as integrated or deliberately declined.

Every article ingestion does two things beyond creating the page: it adds inline `[[wikilinks]]` for every concept the paper touches, and it weaves the finding into each concept page the article contributes to, rather than only adding a Connected Articles entry. At least two of those links must sit in body prose **outside** the `> **Synthesis:**` blockquote (target 3–5); `check-concept-first-mentions.py` counts a synthesis link as the first mention, so run the separate recent-article audit (`audit_recent_articles.py --since <date>`): `DEFECT body links 0/1` is a hard failure.

### The weekly newsletter

A weekly issue summarizes the most significant research and resources added, plus internal changes to the site. English issues live in `content/en/newsletters/<issue-date>.md` and render at `/news/<issue-date>/`. Translated issues live beside them under `content/<locale>/newsletters/` and render at `/<locale>/news/<issue-date>/`; all 32 translated locales carry one, and their archives are at `/<locale>/news/`.

The newsletter feeds follow the same split: `/news/rss.xml` carries the English issues, while `/es/news/rss.xml` and `/fr/news/rss.xml` carry those two translated feeds; every locale still has its own archive page, and issue pages show the language globe when a translation exists.

`python3 tooling/scripts/audit-newsletter-locales.py` compares every translation against the English issue on frontmatter, headings, bullet count and link count, and names the locale and the missing or extra URLs when one drifts. Run it after editing an English issue, because a link added on one side and not the other fails the check even when the page renders.

The format, house style and publishing contract are in **[docs/newsletters.md](docs/newsletters.md)**: the current section order, the masthead, frontmatter, localized editions, editorial note, link rules, and footer.

The newsletter workflow is covered by a family of skills, mirrored under `skills/research/`:

- **Drafting.** `newsletter-issue-drafting` fixes the seven-day window, lists what was added from `git log` rather than memory, decides each item's section from the page's own `audience:` facet, and reads the page's bottom-line paragraph before writing about it. Its `scripts/render-newsletter-preview.py` renders a draft to a standalone page in the site palette, so you can review it without rebuilding the site:

  ```bash
  python3 skills/research/newsletter-issue-drafting/scripts/render-newsletter-preview.py \
    content/en/newsletters/2026-11-07.md --outdir /tmp/newsletter-preview
  python3 -m http.server 4322 --bind 0.0.0.0 --directory /tmp/newsletter-preview
  ```

  Serve it on a port other than the site's own preview, which serves the last build. `newsletter-highlight-selection` decides which studies make the highlights when the week offers more than the issue can carry.

- **Production and editing.** `newsletter-publishing` runs the link pass and the pre-publish checks, including an assertion that every article summary links its study in the first sentence; LinkedIn strips links out of `###` headings on paste, so a heading-only link arrives unfollowable. `newsletter-editorial-quality` carries the prose standard and the absorbed humanizer, educator pass and readability checks.

- **Publishing.** `newsletter-publishing` is the issue-as-page contract, the wiring checklist and the Astro page-family procedure, which now lives in its absorbed reference.

- **Localization.** `newsletter-localization` translates an issue and wires the `newsletterTranslations` collection, the localized route and the archive lookup; the locale-routing, backfill and closeout procedures are absorbed references, while `newsletter-localized-feed` adds the feed.

### Troubleshooting

| Problem | Check |
|---------|-------|
| Site not updating | Confirm the Actions deploy workflow ran: Actions tab → astro-deploy |
| Search index stale | Search is Pagefind-based — run `npm run build` so `dist/pagefind/` regenerates |
| llms.txt out of date | `python3 tooling/scripts/generate-llms-files.py`, then `npm run build` |
| Broken wikilinks | `[[slug]]` must match a file in `content/en/articles/`, `concepts/`, `faqs/` or `resources/`, or a redirect in `src/data/conceptRedirects.ts` / `articleRedirects.ts` |
| Metadata rejected by the build | `python3 tooling/scripts/validate-facets.py` — a facet value must be a concept filed under that field's own registry section |
| An article's sections rejected | `python3 tooling/scripts/audit-article-sections.py --changed` — reports missing practice or Limitations sections, bullet counts outside 3–5 and 2–6, and a Citation that is not last |
| A number is not in its source | `python3 tooling/scripts/verify-number-grounding.py <slug>` — grounded means the token appears in `raw/papers/<file>.md`. Leading-dot p-values, table columns split across lines and values duplicated by HTML conversion are false positives; grep the raw before changing prose |
| British spelling crept in | `python3 tooling/scripts/check-us-english.py --include-docs` — house style is US English; the checker ignores slugs, link targets and inline code |
| A resource link has rotted | `python3 tooling/scripts/check-resource-links.py` — re-checks every resource URL and reports the `last_verified` date to bump |
| A translated issue drifts from the English one | `python3 tooling/scripts/audit-newsletter-locales.py` — reports `links N!=M`, missing or extra URLs, and frontmatter mismatches, one line per locale |
| YAML parsing errors | Quote titles containing colons: `title: "X: Y"` |

### AI-use disclosure in practice

Each commit is stamped with `AI-Model`, `AI-Role` and `AI-Agent` trailers, plus `Human-Review` when a reviewer id is given. Each page carries `ai_assist`, `source_depth`, `verified` and `contributors`, and `reviewed_by` only where a person has actually read it. The commit is the per-change record, the frontmatter is the per-page record, and [AI-USE.md](AI-USE.md) is the policy. `check-ai-disclosure.py` enforces valid values; `check-ai-disclosure-trailers.py` reports commits missing trailers.

---

## Run Your Own Knowledge Base

Everything needed to stand up an equivalent knowledge base for another domain is in [`tooling/`](tooling/):

- **[tooling/README.md](tooling/README.md)** — setup guide
- **[tooling/SKILL.md](tooling/SKILL.md)** — the router and hard rules for the ingestion and export pipeline, written as an agent skill
- **[tooling/SCHEMA.md](tooling/SCHEMA.md)** — page conventions, the typed metadata fields, and the generated vocabulary lists
- **[tooling/scripts/](tooling/scripts/)** — the gates and generators: registry and facet checks, the section audit, number grounding, the US-English checker and its fixer, AI-use disclosure, the commit route, the llms generator, the RSS fetchers and the skill sync
- **[tooling/references/](tooling/references/)** — pipeline architecture, filtering strategies, recovery procedures
- **[tooling/cron/](tooling/cron/)** — the scheduled-job prompt templates
- **[tooling/example/](tooling/example/)** — starter files

The agent skills the pipeline follows are mirrored in [`skills/research/`](skills/research/). They cover inline linking, article and concept page quality and structure, batch ingestion QA, adjacent-research ingestion and evidence-context provenance, discovery recall, source acquisition, page deletion, the EPUB/PDF export, site quality, page deepening, the Astro frontend, FAQ and resource pages, citation form, concept-page design and concept-weave screening, deduplication, backlog triage, bulk link editing, answering questions from the corpus and presenting the answers, keeping an already-ingested source current when it is published, web-report-only sources, commit and README hygiene on a public repo, the ten newsletter skills (drafting, revision, highlight selection, publishing, editorial quality, inline linking, audio, site notes, localization, and localized feeds), RSS and feed authoring, AI-content provenance and public-repo PII hygiene, verifying a rebuilt release asset against the bytes actually served, splitting an overgrown concept page and auditing whether a split is warranted, sweeping a spelling or term change across a whole corpus without collateral damage, and judging whether a discipline's coverage justifies its own page. The newest mirrors cover the work either side of drafting: `pdf-source-identification` and `incoming-batch-dedupe` for deciding what a batch actually contains, `fanout-staging-queues` and `delegated-fanout-closeout` for running subagent waves, `gate-rule-adjudication` and `gate-record-formatting` for a gate verdict that looks wrong, and the locale family (`new-locale-onboarding`, `locale-page-family-install`, `translation-currency-audit`). Two-column PDF extraction is the one technique the agent runs that has no mirror here: it is a general skill in the agent's store, not a research-category one. A closeout family covers what happens after the prose exists: `wiki-ingest-batch-closeout` for a batch that fails late, `wiki-page-prose-gates` for prose that reads well but trips a formatting gate, `corpus-edit-integrity` for proving a scripted edit broke nothing, and `gate-exemption-semantics` for the case where a green gate is exempting the very records you are checking. The Connected sections have their own set: adding or reordering them on a page, translating their glosses and labels into each locale, and moving the lists onto typed facets. `scholarly-discovery-recall` is the one to read when the scan is missing papers the maintainer finds by hand: it carries the measurement procedure and the OpenAlex API traps, and `tooling/references/openalex.md` holds the invocations.

Those mirrors are scrubbed, public-safe copies of the agent's own installed skills: the repo copy uses `<WIKI>` for the repository root and `<AGENT>` for the skill store, and names no person and no agent product. Everything else is identical. `python3 tooling/scripts/sync-skills.py --check` normalizes those sanctioned differences and reports only real content drift; `--to-repo` refreshes a mirror with the redaction applied, and `--to-installed` copies the other way. Which side is authoritative depends on the file: a skill's `SKILL.md` is behavior, so the installed copy wins, while `tooling/scripts/` is the working copy the pipeline runs, so the repo wins.

[AGENTS.md](AGENTS.md) documents the page-structure rules and the inline-link requirement an agent must follow on every ingestion.

To start your own, copy `tooling/` and `skills/` into a new repository and follow `tooling/README.md`. No API keys are required.

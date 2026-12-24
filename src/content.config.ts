import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { FACET_VOCAB } from './data/facetVocab';
import { VIDEO_SLUGS } from './data/videos';
import { COLLECTIONS, CONTENT_ROOT, DEFAULT_LOCALE_DIR, TRANSLATED_LOCALES } from './config/content';

// Every page lives at <content root>/<locale>/<collection>/<slug>.md; the root
// and the default locale's folder are configuration (site.config.json `content`),
// so a clone can be re-pointed at another folder or another topic without code
// changes. See src/config/content.ts.
const contentDir = (...parts: string[]) => resolve(process.cwd(), CONTENT_ROOT, ...parts);

const articlesDir = contentDir(DEFAULT_LOCALE_DIR, 'articles');
const conceptsDir = contentDir(DEFAULT_LOCALE_DIR, 'concepts');
const faqsDir = contentDir(DEFAULT_LOCALE_DIR, 'faqs');
const resourcesDir = contentDir(DEFAULT_LOCALE_DIR, 'resources');
// Newsletters are English-only and are not one of the knowledge-base collections:
// they carry no translations and no facets, so they stay out of COLLECTIONS and
// out of the translation globs.
const newslettersDir = contentDir(DEFAULT_LOCALE_DIR, 'newsletters');
// Episode pages (English-only, see the `audio` collection at the foot of this file).
// Declared here because the `connected_podcasts` validator below reads the directory
// while the concept schema is being built.
const audioDir = contentDir(DEFAULT_LOCALE_DIR, 'audio');

// Keep `created`/`updated` as the ORIGINAL frontmatter string (e.g.
// "2026-08-16T20:02:54-04:00"). We must NOT pass them through `z.date()`
// + `toISOString()`, which would shift an Eastern-evening timestamp to the
// next calendar day in UTC. The full timestamp string is used for sorting
// (sidebar, RSS) and date-grouping (journal), all of which read the date
// part via `.split('T')[0]`.
const timeField = z
  .union([z.date(), z.string()])
  .transform(v => (v instanceof Date ? v.toISOString() : String(v)));

// The date the PAPER was published, which is NOT the same as `created` (the date
// this page was ingested — see the cron prompts: created is deliberately the
// ingestion date, so a paper published last year but ingested today still shows up
// in "Recent Articles"). Kept as a string, because the precision available depends
// on the source: a journal PDF may carry a full date, arXiv gives a submission day,
// a book chapter often only a year. Accepted forms are 'YYYY-MM-DD', 'YYYY-MM' and
// 'YYYY'; anything else fails the build rather than rendering a mystery date.
const publishedField = z
  .union([z.date(), z.string()])
  .transform(v => (v instanceof Date ? v.toISOString().split('T')[0] : String(v).trim()))
  .refine(v => /^\d{4}(-\d{2}(-\d{2})?)?$/.test(v), {
    message: 'published must be YYYY, YYYY-MM or YYYY-MM-DD',
  })
  .optional();

// ==== Editorial validation (2026-09-05) ====
// Concept references are typed: each facet field accepts only the concept slugs of
// one registry section. `concepts/` is committed (unlike raw/),
// so we derive the authoritative slug set at load time from the concepts dir.
const CONCEPT_SLUGS = new Set(
  readdirSync(conceptsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.slice(0, -3)),
);

// `connected_faqs` must reference existing FAQ pages only (2026-09-06). faqs/
// is committed, so the authoritative set derives from the faqs dir at load time.
const FAQ_SLUGS = new Set(
  readdirSync(faqsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.slice(0, -3)),
);
// Shared schema: normalized to a string array, then every entry must be a real
// FAQ slug (matched against the faqs collection, mirroring the Sveltia CMS
// relation widget on the same field).
// `connected_podcasts` points at episode pages by slug (content/en/audio/<slug>.md).
// It is the page's own statement that an episode belongs to it: the episode keeps
// `concepts` for the feed's dating, and the two are checked against each other at
// build time so neither side can drift.
const AUDIO_SLUGS = new Set(
  readdirSync(audioDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.slice(0, -3)),
);
const connectedPodcasts = z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional()
  .refine(arr => (arr ?? []).every(slug => AUDIO_SLUGS.has(slug)), {
    message: 'connected_podcasts must be existing episode slugs (content/en/audio/)',
  });

// `connected_videos` points at explainer videos, which have no page of their own:
// they are data (src/data/videos.ts), and a page names the ones it embeds. The
// video names its pages back, and the build fails if the two disagree.
const connectedVideos = z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional()
  .refine(arr => (arr ?? []).every(slug => VIDEO_SLUGS.has(slug)), {
    message: 'connected_videos must be slugs from src/data/videos.ts',
  });

// `connected_resources` is the same idea for resource pages: slugs from resources/.
const RESOURCE_SLUGS = new Set(
  readdirSync(resourcesDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.slice(0, -3)),
);
const connectedResources = z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional()
  .refine(arr => (arr ?? []).every(slug => RESOURCE_SLUGS.has(slug)), {
    message: 'connected_resources must be existing resource slugs',
  });

// `connected_notebooks` names public Gemini (NotebookLM) notebooks a reader can
// open to explore the page's topic further or generate ancillary materials from
// it. A notebook has no page of its own here, so each entry carries its own title
// and link rather than a slug; the URL is validated as http(s) because a link out
// is only useful if it resolves. Optional, and locale-independent: the same
// notebook serves every translation of the page.
const NOTEBOOK_URL = /^https?:\/\/[^\s]+$/;
const connectedNotebooks = z
  .any()
  .transform(v => (Array.isArray(v) ? v : []))
  .optional()
  .refine(arr => (arr ?? []).every(n => n && typeof n === 'object'
    && typeof n.title === 'string' && n.title.trim() !== ''
    && typeof n.url === 'string' && NOTEBOOK_URL.test(n.url)), {
    message: 'connected_notebooks must be {title, url} entries with an http(s) url',
  });

const connectedFaqs = z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional()
  .refine(arr => (arr ?? []).every(slug => FAQ_SLUGS.has(slug)), {
    message: 'connected_faqs must be existing FAQ slugs',
  });

// `connected_concepts` / `connected_articles` (2026-11-19): the closing "Connected
// Concepts" / "Connected Articles" lists moved from markdown body sections into
// frontmatter, like connected_faqs/connected_resources. The renderer pulls each
// target's own (already-translated) title + summary, so there is no per-locale gloss
// to maintain. Normalized to a string array; a target with no page is skipped at
// render time rather than failing the build.
const connectedConcepts = z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional();
const connectedArticles = z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional();

// `sources` must be a raw/papers/<slug>.md path — NOT an external URL (a DOI,
// landing page, or bare http link). The schema validates FORMAT only: raw/ is
// gitignored and therefore absent in CI, so a filesystem existence check would
// pass locally but break the GitHub Actions build. Existence of the raw file is
// instead enforced by the pre-build lint (inline_link/check tooling).
const rawSourcePath = z
  .string()
  .refine(p => /^raw\/papers\/[a-zA-Z0-9._-]+\.md$/.test(p), {
    message: "sources entries must be 'raw/papers/<slug>.md' paths, not URLs",
  });

// Optional structured metadata fields (added 2026-08-29 tag migration).
// These fields hold metadata that is not a concept: how the study was done, who it
// is for, what educational level, and which kind of page this is. Normalized to a controlled vocabulary (2026-09-06):
// audience/level/research_method/discipline/category are each restricted to a
// fixed enum (see content.config.ts canonical arrays), mirroring the Sveltia CMS
// select widgets. Kept lowercase space-separated so the raw token doubles as the
// human-readable PageFind facet label (search.astro facets display these verbatim).
const enumList = (...opts: string[]) => z
  .any()
  .transform(v => (Array.isArray(v) ? v.map(String) : []))
  .optional()
  .refine(arr => (arr ?? []).every(v => opts.includes(v)), {
    message: 'value must be one of the allowed options',
  });

// Facet fields: the allowed values ARE the concept slugs of one registry
// section, imported from the generated src/data/facetVocab.ts. Adding a concept
// to a registry section therefore extends the vocabulary automatically, with no
// second list to maintain.
const facetList = (facet: keyof typeof FACET_VOCAB) =>
  enumList(...FACET_VOCAB[facet]);

const structuredMeta = {
    // Typed facet fields (2026-09-17). Each mirrors one section of
    // concepts.registry.yaml, and its allowed values are exactly that section's
    // concept slugs (see src/data/facetVocab.ts, generated). This is the typed
    // layer that replaced the old per-page tag list: a facet value says which concepts a page
    // touches, a facet field says what KIND of concept it is, so the search
    // facets can ask "show me pedagogy studies" without scanning a mixed list.
    // Vocabulary drift is impossible in the direction that matters: a concept
    // added to a registry section becomes a legal value on the next build, and a
    // value of the wrong kind fails the build.
    foundations: facetList('foundations'),
    pedagogy: facetList('pedagogy'),
    technology: facetList('technology'),
    assessment: facetList('assessment'),
    methods: facetList('methods'),
    institutions: facetList('institutions'),
    ethics: facetList('ethics'),
    // Study design and data collection. Values that duplicate a concept page's own
    // vocabulary (benchmark, rct, meta-analysis/systematic review, qualitative and
    // quantitative research, mixed methods, design-based research, educational
    // measurement, learning analytics) were removed on 2026-09-20: those belong in
    // the concept facet fields (`methods`, `assessment`, `technology`), and having
    // both meant ~300 pages stated the same method twice in two vocabularies.
    // So a design-research study records the tradition in `methods` and its study design
    // here: classroom DBR cycles → `design and evaluation study`; the information-systems
    // variant (intervention inside an organisation, per Sein et al.) → `action design research`.
    research_method: enumList(
        'action design research',
        'bibliometric',
        'case study',
        'delphi',
        'design and evaluation study',
        'experiment',
        'instrument development',
        'interviews',
        'latent profile analysis',
        'literature review',
        'longitudinal study',
        'network analysis',
        'policy analysis',
        'position paper',
        'process-outcome modeling',
        'quasi-experiment',
        'secondary analysis',
        'structural equation modeling',
        'survey',
        'system development',
        'thematic analysis',
        'theoretical analysis',
        'user study',
    ),
    discipline: enumList(
        'arts education',
        'biology education',
        'business education',
        'chemistry education',
        'civic and political education',
        'cs education',
        'design education',
        'engineering education',
        'english education',
        'environmental education',
        'history education',
        'humanities education',
        'information technology',
        'language learning',
        'learning sciences',
        'legal education',
        'library and information science',
        'math education',
        'medical education',
        'music education',
        'nursing education',
        'physics education',
        'professions education',
        'psychology education',
        'reading education',
        'science education',
        'social sciences education',
        'statistics and data science education',
        'stem education',
        'teacher education',
        'vocational education',
        'writing education',
    ),
    // Readership only: who the page is written for. The People section keeps its
    // concept pages for browsing, but it no longer backs a metadata field - the
    // retired `stakeholders` field restated this one (audience: learners beside
    // stakeholders: student-experience on 174 pages) or filed topics that belong in
    // a topic facet (teacher-ai-competency, student-experience).
    audience: enumList(
        'administrators',
        'assessment designers',
        'assessment professionals',
        'curriculum designers',
        'educational technology developers',
        'faculty developers',
        'institutions',
        'instructional designers',
        'instructors',
        'learners',
        'learning analytics designers',
        'librarians',
        'medical educators',
        'parents and families',
        'policymakers',
        'researchers',
        'software developers',
    ),
    level: enumList(
        'adult learning',
        'graduate',
        'higher ed',
        'k 12',
        'middle school',
        'preschool',
        'primary education',
        'secondary',
        'special education',
        'undergraduate',
    ),
    page_kind: enumList(
        'framework',
        'synthesis',
        'evaluation',
        'design case',
        'implementation',
        'commentary',
    ),
};

// Provenance and AI-use disclosure (added 2026-09-22). Not rendered by the site:
// the fields travel with the markdown so the repository, the offline editions and
// any harvested copy of the corpus carry the record. The policy these fields
// implement is AI-USE.md; AI systems are never listed as contributors, because
// authorship requires accountability they cannot carry (COPE/ICMJE position).
//
// `ai_assist` describes the AI contributions to the text as it now stands, newest
// last. The per-change record is in git: commits made with tooling/ai-commit.sh
// carry AI-Model/AI-Role trailers, which survive page rewrites that would leave a
// frontmatter field stale.
const contributorId = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]*$/, 'contributor id: lowercase, hyphenated (see site.config.json)');

const aiRole = z.enum([
  'drafting',
  'revision',
  'link classification',
  'summarization',
  'translation',
  'none',
]);

const provenance = {
  // People accountable for the page, by id, resolved from site.config.json.
  contributors: z.array(contributorId).optional(),
  // People who have actually read and checked the page. Absent means the record
  // does not assert a review; it is never set as a default.
  reviewed_by: z.array(contributorId).optional(),
  // Ordered record of AI contributions to the current text. A page with no AI
  // involvement would carry role 'none'; absence means 'not recorded' (pages
  // created before the per-page fields were introduced).
  ai_assist: z
    .array(
      z.object({
        model: z.string().min(1),
        role: aiRole,
        // Unquoted YAML dates arrive as Date objects, so accept both and store ISO.
        date: z
          .union([z.string(), z.date()])
          .optional()
          .transform(v => (v instanceof Date ? v.toISOString().slice(0, 10) : (v ?? ''))),
        agent: z.string().optional(),
      }),
    )
    .optional(),
  // How much of the source the page was written from. Articles only: concept and
  // FAQ pages synthesize across many sources.
  source_depth: enumList('full text', 'abstract only', 'metadata only'),
  // Which checks were run on the page.
  verified: enumList('citation', 'numbers', 'quotes', 'links'),
};

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: articlesDir }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    published: publishedField,
    sources: z.array(rawSourcePath),
    confidence: z.enum(['high', 'medium', 'low']),
    // Article-only, optional for backward compatibility. It records where the
    // evidence behind the page was actually collected, which is a different
    // question from `confidence` (how well supported the claims are) and from
    // `discipline`/`level` (what the paper is about). Absence means "not yet
    // classified", never "educational".
    evidence_context: z.enum(['educational', 'non_educational', 'mixed']).optional(),
    source_url: z.string().optional(),
    // The paper's own DOI, bare (no https://doi.org/ prefix), when the source has one.
    // Backfilled from each page's `## Citation`; absent means the source prints no DOI
    // (arXiv preprints, agency reports), never "unknown". Dedupe reads this field, so a
    // batch of re-sent PDFs can be checked with one exact-match query.
    doi: z.string().optional(),
    // Article pages carry NO Connected Concepts / Connected Articles / Connected FAQs /
    // Connected Resources sections or fields (rule change 2026-09-27); only Connected
    // Videos and Connected Notebooks render on an article.
    connected_notebooks: connectedNotebooks,
    // A video that explains the paper, embedded after the body. Same registry and
    // same bidirectional pairing rule as the other families.
    connected_videos: connectedVideos,
    ...structuredMeta,
    ...provenance,
  }),
});

const concepts = defineCollection({
  loader: glob({ pattern: '*.md', base: conceptsDir }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    confidence: z.enum(['high', 'medium', 'low']),
    source_url: z.string().optional(),
    connected_faqs: connectedFaqs,
    connected_resources: connectedResources,
    connected_concepts: connectedConcepts,
    connected_articles: connectedArticles,
    connected_podcasts: connectedPodcasts,
    connected_videos: connectedVideos,
    connected_notebooks: connectedNotebooks,
    ...structuredMeta,
    ...provenance,
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '*.md', base: faqsDir }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    weight: z.number().catch(0).transform(v => Number.isFinite(v) ? v : 0).optional(),
    source_url: z.string().optional(),
    connected_faqs: connectedFaqs,
    connected_resources: connectedResources,
    connected_concepts: connectedConcepts,
    connected_articles: connectedArticles,
    connected_podcasts: connectedPodcasts,
    connected_videos: connectedVideos,
    connected_notebooks: connectedNotebooks,
    ...structuredMeta,
    ...provenance,
  }),
});

// ==== Resources (2026-09-20) ====
// A resource is something a reader can go and use: a free tool, a collection of
// tools or activities, a prompt library, an instrument pack, an open format. It is
// NOT a paper — there is no study design, no citation of its own, and no claim to
// ground — so this collection deliberately drops `sources`, `research_method` and
// `page_kind`, and adds the fields that describe a link out: where it lives, what
// it is, who made it, whether the code is open, and when the link was last checked.
// The shared typed facets still apply, so a resource joins the same concept graph
// and the same search filters as articles and concept pages.
const RESOURCE_TYPES = [
    'application',
    'ai tutor',
    'agent skill',
    'developer tool',
    'custom app builder',
    'prompt or gem library',
    'collection of tools',
    'app gallery',
    'collection of activities',
    'assessment instrument',
    'open format or specification',
    'research collection',
    'ebook or guide',
    'case study collection',
    'dataset or benchmark',
];

const httpUrl = (field: string) => z
  .string()
  .refine(v => /^https?:\/\/[^\s]+$/.test(v), {
    message: `${field} must be an http(s) URL`,
  });

const resources = defineCollection({
  loader: glob({ pattern: '*.md', base: resourcesDir }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    // One sentence for the /resources listing, so the index does not have to parse
    // the body.
    summary: z.string(),
    url: httpUrl('url'),
    source_code: httpUrl('source_code').optional(),
    // Who made it. Some projects publish no individual author: put the project or
    // account name and say so in the body rather than inventing a person.
    author: z.string(),
    author_url: httpUrl('author_url').optional(),
    resource_type: enumList(...RESOURCE_TYPES),
    access: enumList('free', 'free with account', 'freemium'),
    license: z.string().optional(),
    // External links rot: this is the date a person or a cron check last confirmed
    // the url resolves. The link-checking script reads it.
    last_verified: z.string(),
    connected_resources: connectedResources,
    connected_concepts: connectedConcepts,
    connected_articles: connectedArticles,
    // A resource page may point back at an FAQ it answers; optional, usually empty.
    connected_faqs: connectedFaqs,
    // Explainer videos a resource page embeds, same registry and same pairing rule
    // as the concept and FAQ pages.
    connected_videos: connectedVideos,
    ...structuredMeta,
    ...provenance,
  }),
});

// ==== Locale content (i18n, 2026-09-22; content root 2026-09-22) ====
// The layout, applied to this repo: one content root holds every language,
//     <content root>/<locale>/<collection>/<slug>.md
// with the default locale in its own folder alongside the others:
//   content/en/faqs/designing-ai-into-learning.md -> /aied/faq/designing-ai-into-learning/
//   content/fr/faqs/designing-ai-into-learning.md -> /aied/fr/faqs/designing-ai-into-learning/
// The root and the default folder are configuration (site.config.json `content`),
// and the locale list comes from `i18n.locales`, so adding a language or moving
// the tree needs no code change here.
//
// Only translated pages exist in a locale folder; everything else falls back to the
// English page at its English URL, so nothing dead-ends.
//
// Collection ids stay `<locale>/<collection>/<slug>` (relative to the content root),
// which is what the [locale] routes and `translation_of` use.
// ==== Newsletters (2026-10-23) ====
// One file per issue at <content>/en/newsletters/<issue-date>.md, rendered at
// /aied/news/<issue-date>/ and listed on /aied/news/. `created` is the issue date
// (full timestamp, like every other page, so the sidebar and journal can sort it).
// `status` lets a draft sit in the folder without appearing on the site.
const newsletters = defineCollection({
  loader: glob({ pattern: '*.md', base: newslettersDir }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    issue: z.number(),
    // One sentence for the /news listing and the feed description.
    summary: z.string(),
    status: z.enum(['draft', 'ready', 'published']).catch('published'),
    spotlight: z.array(z.string()).optional(),
  }),
});

// Translated newsletter issues. These live beside the other locale content at
// <content root>/<locale>/newsletters/<issue-date>.md and are rendered by the
// localized news detail route. They are kept out of the English-only
// `newsletters` collection so the default archive and feed cannot accidentally
// list a translation as an issue of its own.
const newsletterTranslations = defineCollection({
  loader: glob({
    pattern: `{${TRANSLATED_LOCALES.join(',')}}/newsletters/*.md`,
    base: resolve(process.cwd(), CONTENT_ROOT),
  }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    issue: z.number(),
    summary: z.string(),
    status: z.enum(['draft', 'ready', 'published']).catch('published'),
    spotlight: z.array(z.string()).optional(),
    translation_of: z.string(),
    translation_note: z.string().optional(),
    source_updated: timeField.optional(),
    ...provenance,
  }),
});

// ==== Audio (2026-11-18) ====
// One file per episode at <content>/en/audio/<slug>.md, rendered at
// /aied/audio/<slug>/ and listed at /aied/audio/. The body is the transcript, so
// the words and the audio ship as one page and the feed can carry the transcript
// too. English-only, like the newsletters, and deliberately outside COLLECTIONS:
// episodes are not knowledge-base pages, and the translation globs should never
// expect a copy of one in another language.
//
// The mp3s live in the `audio-latest` GitHub release rather than the repository:
// a 20-minute episode is about 15 MB, and every rebuild would otherwise carry every
// episode. `audio_file` is the asset name inside that release.
const audio = defineCollection({
  loader: glob({ pattern: '*.md', base: audioDir }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    episode: z.number(),
    // One or two sentences for the /audio listing and the feed description.
    summary: z.string(),
    status: z.enum(['draft', 'ready', 'published']).catch('published'),
    audio_file: z.string(),
    duration: z.number(),
    audio_bytes: z.number(),
    // The transcript as a standalone .txt asset in the same release, so it can be
    // downloaded on its own and named in the feed's <podcast:transcript>.
    transcript_file: z.string(),
    transcript_bytes: z.number(),
    // Pages the episode is attached to. Each names the episode back in
    // `connected_podcasts`; the build fails if the two disagree.
    concepts: z.array(z.string()).default([]),
    faqs: z.array(z.string()).default([]),
    // Everything spoken in the episode, for the feed and the episode page. The
    // transcript body carries the formatting; this is the tagline above it.
    speakers: z.array(z.string()).default([]),
  }),
});

const TRANSLATED_COLLECTIONS = COLLECTIONS.filter((name) => name !== 'articles');

const translations = defineCollection({
  loader: glob({
    pattern: `{${TRANSLATED_LOCALES.join(',')}}/{${TRANSLATED_COLLECTIONS.join(',')}}/*.md`,
    base: resolve(process.cwd(), CONTENT_ROOT),
  }),
  schema: z.object({
    title: z.string(),
    created: timeField,
    updated: timeField.optional().transform(v => v ?? ''),
    // The English page this translates, as a content-relative path without the
    // extension, e.g. 'faqs/designing-ai-into-learning'.
    translation_of: z.string(),
    // One-line note about the translation for readers: who or what produced it and
    // whether a human has read it. Kept in frontmatter so it travels with the file.
    translation_note: z.string().optional(),
    // The English page's `updated` value at the moment this translation was made.
    // Translating is expensive, so a translation is only redone when the source text
    // actually changed: check-translation-staleness.py compares this against the
    // English page and reports the ones that moved on.
    source_updated: timeField.optional(),
    // Resource fields. A translated resource page carries the same link, author and
    // access terms as the English one; the values stay in English (a product name is
    // not translated) and are rendered on the translated page as they are on the
    // English one. Declared here because Zod strips unknown keys silently: without
    // them the translated resource page would lose its link and credit line.
    summary: z.string().optional(),
    url: httpUrl('url').optional(),
    source_code: httpUrl('source_code').optional(),
    author: z.string().optional(),
    author_url: httpUrl('author_url').optional(),
    resource_type: enumList(...RESOURCE_TYPES).optional(),
    access: enumList('free', 'free with account', 'freemium').optional(),
    license: z.string().optional(),
    last_verified: z.string().optional(),
    weight: z.number().catch(0).transform(v => Number.isFinite(v) ? v : 0).optional(),
    confidence: z.enum(['high', 'medium', 'low']).optional(),
    connected_resources: connectedResources,
    connected_concepts: connectedConcepts,
    connected_articles: connectedArticles,
    connected_faqs: connectedFaqs,
    ...structuredMeta,
    ...provenance,
  }),
});

export const collections = { articles, concepts, faqs, resources, newsletters, newsletterTranslations, audio, translations };
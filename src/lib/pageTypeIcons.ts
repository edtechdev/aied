/**
 * Page-type icons, in one place so the templates and the markdown pipeline draw
 * the same mark.
 *
 * These are inline Lucide SVGs (`stroke="currentColor"`), matching the icons the
 * sidebar's "Recently Added Pages" list and the journal page use. They replaced
 * emoji (❓, 🧰): emoji carry their own colour from the system emoji font — the
 * red question mark being the obvious offender — so they ignore the surrounding
 * text colour and can't follow the theme.
 */

export type PageKind = 'article' | 'concept' | 'faq' | 'resource' | 'newsletter' | 'audio';

const PATHS: Record<PageKind, string> = {
  // Lucide file-text
  article:
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path>',
  // Lucide lightbulb
  concept:
    '<line x1="9" y1="18" x2="15" y2="18"></line><line x1="10" y1="22" x2="14" y2="22"></line><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5z"></path>',
  // Lucide circle-help
  faq:
    '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>',
  // Lucide newspaper (the newsletter issues at /news)
  newsletter:
    '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V6"></path><path d="M18 14h-8"></path><path d="M15 18h-5"></path><path d="M10 6h8v4h-8V6Z"></path>',
  // Lucide headphones (the podcast episodes at /audio)
  audio:
    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path>',
  // Lucide toolbox
  resource:
    '<path d="M2 9a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"></path><path d="M8 8V6.5A2.5 2.5 0 0 1 10.5 4h3A2.5 2.5 0 0 1 16 6.5V8"></path><line x1="7" y1="12.5" x2="7" y2="14.5"></line><line x1="12" y1="12.5" x2="12" y2="14.5"></line><line x1="17" y1="12.5" x2="17" y2="14.5"></line>',
};

export const PAGE_KIND_LABEL: Record<PageKind, string> = {
  audio: 'Podcast',
  newsletter: 'Newsletter',
  article: 'Article',
  concept: 'Concept',
  faq: 'FAQ',
  resource: 'Resource',
};

/** The head-of-page badge label, e.g. "Research Article". */
export const PAGE_KIND_BADGE: Record<PageKind, string> = {
  audio: 'Podcast',
  newsletter: 'Newsletter',
  article: 'Research Article',
  concept: 'Concept',
  faq: 'FAQ',
  resource: 'Resource',
};

/** The section heading this kind's connected list uses, lowercase, for matching. */
export const CONNECTED_SECTION_KIND: Record<string, PageKind> = {
  'connected concepts': 'concept',
  'connected articles': 'article',
  'connected faqs': 'faq',
  'connected resources': 'resource',
  'connected podcasts': 'audio',
};

/**
 * Icon markup for one page kind. The class is styled globally (muted by default,
 * primary on link hover); the SVG takes its colour from `currentColor`.
 */
/**
 * Lucide "rss" mark, for feed links. Not a page kind: a feed is an affordance on a
 * link, not a type of page, so it stays out of PageKind and its label/badge maps.
 *
 * The inline style (rather than the .page-type-icon class) keeps the icon in the
 * link's own colour, which is how the journal's feed link has always looked. The
 * same string works in an Astro template and in a set:html fragment.
 */
export const RSS_ICON_PATH =
  '<path d="M4 11a9 9 0 0 1 9 9"></path><path d="M4 4a16 16 0 0 1 16 16"></path><circle cx="5" cy="19" r="1"></circle>';

/**
 * Lucide "sparkles", for the page that hands the knowledge base to the reader's own
 * AI assistant. Like the RSS mark this is not a page kind — it marks a destination
 * that is about use rather than a type of content — so it stays out of PageKind and
 * its label/badge maps, which the corpus gates validate.
 */
export const AI_ICON_PATH =
  '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path>';

export function aiIcon(size = 16): string {
  return (
    `<svg class="page-type-icon" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"` +
    ` viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"` +
    ` stroke-linejoin="round" aria-hidden="true" focusable="false">${AI_ICON_PATH}</svg>`
  );
}

/** Lucide "search", for the search page. Another affordance, not a page kind. */
export const SEARCH_ICON_PATH =
  '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>';

export function searchIcon(size = 16): string {
  return (
    `<svg class="page-type-icon" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"` +
    ` viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"` +
    ` stroke-linejoin="round" aria-hidden="true" focusable="false">${SEARCH_ICON_PATH}</svg>`
  );
}

export function rssIcon(size = 16): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"` +
    ` viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"` +
    ` stroke-linejoin="round" aria-hidden="true" focusable="false"` +
    ` style="display:inline-block;vertical-align:-0.15em;margin-right:0.2rem;">${RSS_ICON_PATH}</svg>`
  );
}

export function pageTypeIcon(kind: PageKind, size = 16): string {
  return (
    `<svg class="page-type-icon" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"` +
    ` viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"` +
    ` stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[kind]}</svg>`
  );
}

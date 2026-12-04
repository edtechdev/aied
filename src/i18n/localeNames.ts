/**
 * English names for the site's locales.
 *
 * site.config.json carries one `label` per locale — the name in that language
 * ("Español", "中文") — because that is what a switcher shows a reader who already
 * reads it. The home page's language index is read by people who may not, so it
 * prints both: the native name first, the English name in parentheses. This is the
 * only place the English names live; they are not configuration, they are the gloss
 * on a list, so they stay out of site.config.json.
 *
 * A code with no entry falls back to the native label alone rather than inventing a
 * name — adding a locale therefore needs no edit here, it just loses the gloss.
 */
export const ENGLISH_LOCALE_NAMES: Record<string, string> = {
  en: 'English',
  am: 'Amharic',
  ar: 'Arabic',
  bg: 'Bulgarian',
  bn: 'Bengali',
  cs: 'Czech',
  da: 'Danish',
  de: 'German',
  el: 'Greek',
  es: 'Spanish',
  fa: 'Persian',
  fi: 'Finnish',
  fr: 'French',
  ha: 'Hausa',
  he: 'Hebrew',
  hi: 'Hindi',
  hr: 'Croatian',
  hu: 'Hungarian',
  id: 'Indonesian',
  ms: 'Malay',
  it: 'Italian',
  ja: 'Japanese',
  ko: 'Korean',
  mr: 'Marathi',
  nl: 'Dutch',
  no: 'Norwegian',
  pl: 'Polish',
  pt: 'Portuguese',
  ro: 'Romanian',
  ru: 'Russian',
  sk: 'Slovak',
  sr: 'Serbian',
  sv: 'Swedish',
  sw: 'Swahili',
  ta: 'Tamil',
  th: 'Thai',
  tl: 'Tagalog',
  tr: 'Turkish',
  uk: 'Ukrainian',
  ur: 'Urdu',
  vi: 'Vietnamese',
  zh: 'Chinese',
  'zh-hant': 'Traditional Chinese',
};

export function englishLocaleName(code: string): string | undefined {
  return ENGLISH_LOCALE_NAMES[code];
}

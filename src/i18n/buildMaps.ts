/**
 * Build-time maps written from the whole content tree before the sharded build
 * starts holding locales out of `content/`.
 *
 * Both `translationMapFrom()` and `localizedTitles()` are built from content
 * collections, so each shard only sees the locales it kept: the language
 * switcher, the sidebar's taxonomy, the starred list and the per-locale JSON
 * endpoints all told readers that half the translations did not exist, and the
 * left sidebar listed English titles on a Spanish page.
 *
 * `tooling/scripts/write-translation-map.py` writes these files while the tree
 * is whole; every consumer unions them into what the collections gave it, so a
 * shard's answer matches a single-process build.
 *
 * Server-only: reads the repository root at build time.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isLeanWeb } from './webMode';

function readJson<T>(name: string): T | null {
  const path = resolve(process.cwd(), name);
  try {
    return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as T) : null;
  } catch (error) {
    console.warn(`[build-maps] could not read ${name}:`, error);
    return null;
  }
}

let routesCache: Record<string, string[]> | undefined;
let titlesCache: Record<string, Record<string, string>> | undefined;
export interface NewsIssue {
  title: string;
  summary: string;
  status: string;
  created: string;
}

let newsCache: Record<string, Record<string, NewsIssue>> | undefined;

/**
 * `<locale>` → every site-relative route that has a translated page there.
 *
 * Always empty in lean mode: the maps describe the whole content tree, and the
 * lean build publishes none of those translated routes, so consuming them would
 * advertise pages that do not exist in `dist/`.
 */
export function wholeTranslationMap(): Record<string, string[]> {
  if (isLeanWeb) return {};
  routesCache ??= readJson<Record<string, string[]>>('.translation-map.json') ?? {};
  return routesCache;
}

/** `<locale>` → `{'<collection>/<slug>': translated title}`. Empty in lean mode. */
export function wholeTitles(): Record<string, Record<string, string>> {
  if (isLeanWeb) return {};
  titlesCache ??= readJson<Record<string, Record<string, string>>>('.titles-map.json') ?? {};
  return titlesCache;
}

/**
 * `<locale>` → `{ '<issue slug>': {title, summary, status} }` for translated
 * newsletter issues. The archive page is built for every locale in every shard,
 * so the pass that writes a locale's copy usually did not hold that locale.
 */
export function wholeNewsletters(): Record<string, Record<string, NewsIssue>> {
  if (isLeanWeb) return {};
  newsCache ??= readJson('.newsletters-map.json') ?? {};
  return newsCache;
}

/** Union `extra` routes into a locale-keyed route map, without duplicates. */
export function unionRoutes(
  target: Record<string, string[]>,
  extra: Record<string, string[]>,
): Record<string, string[]> {
  for (const [code, routes] of Object.entries(extra)) {
    const list = (target[code] ||= []);
    for (const route of routes) if (!list.includes(route)) list.push(route);
  }
  return target;
}

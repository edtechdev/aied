import { getCollection } from 'astro:content';
import { NEWSLETTER_AUDIO } from '../data/podcast';
import { changesByDay, dayEntry, documentFor, enabled, type Entry } from './standardSite';

// One inventory for the HTML verification links, listening pages, daily lists
// and publication manifest. No RSS parsing, client-side code or build-time login.
async function collect() {
  const [news, audio, articles, concepts, faqs, resources] = await Promise.all([
    getCollection('newsletters'), getCollection('audio'), getCollection('articles'),
    getCollection('concepts'), getCollection('faqs'), getCollection('resources'),
  ]);
  const issues = news.filter(page => page.data.status !== 'draft');
  const episodes = audio.filter(page => page.data.status !== 'draft');
  const days = changesByDay([
    ['articles', 'Article', articles], ['concepts', 'Concept', concepts], ['faqs', 'FAQ', faqs],
    ['resources', 'Resource', resources], ['news', 'Newsletter', issues], ['audio', 'Audio', episodes],
  ]);
  const entries: Entry[] = [];
  const readings = [];
  for (const { id, data } of [...issues, ...episodes]) {
    const slug = id.replace(/\.md$/, '');
    const isEpisode = 'audio_file' in data;
    const entry: Entry = {
      channel: isEpisode ? 'audio' : 'news', path: `/${slug}/`, title: data.title,
      description: data.summary, publishedAt: new Date(data.created).toISOString(),
      updatedAt: data.updated ? new Date(data.updated).toISOString() : undefined,
    };
    entries.push(entry);
    // A newsletter and its reading belong to different publications. Give
    // each its own verifiable URL rather than using ../news/ or two head links.
    if (!isEpisode && NEWSLETTER_AUDIO[slug]) {
      readings.push({ slug, title: data.title, summary: data.summary });
      entries.push({ ...entry, channel: 'audio', path: `/readings/${slug}/`,
        title: `${data.title} (audio reading)` });
    }
  }
  for (const [day, items] of days) entries.push(dayEntry(day, items));
  entries.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt) || a.path.localeCompare(b.path));
  const links = new Map<string, string>();
  const seen = new Set<string>();
  for (const entry of entries) {
    const { uri, route } = documentFor(entry);
    if (seen.has(uri) || links.has(route)) throw new Error(`Duplicate Standard.site document: ${route}`);
    seen.add(uri);
    links.set(route, uri);
  }
  return { entries, days, readings, links };
}

let inventory: ReturnType<typeof collect> | undefined;
export function standardContent() {
  if (import.meta.env.DEV) return collect();
  return inventory ??= collect();
}

export async function documentLink(route: string) {
  if (!enabled || !/^\/(?:news|audio|journal)\//.test(route)) return undefined;
  return (await standardContent()).links.get(route.replace(/\/?$/, '/'));
}

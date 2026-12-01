/**
 * Items for a locale's newsletter-only feed (/aied/<locale>/news/rss.xml).
 *
 * The feed is a static endpoint, so it is written in EVERY shard pass, including
 * passes that held this locale out of `content/`. Reading only
 * `newsletterTranslations` produced an empty feed whenever the last pass to write
 * it did not hold the locale — which is how /aied/es/news/rss.xml shipped with
 * zero items while the Spanish issues existed.
 *
 * With the collection present the items carry the full translated body, because
 * a feed reader can render it. Without it, the whole-tree map still knows each
 * issue's title, summary and date, so the feed lists the issues with their
 * summary as the description rather than arriving empty.
 */
import { getCollection } from 'astro:content';
import siteConfig from '../config/siteConfig';
import { renderMarkdown } from './markdown';
import { wholeNewsletters } from '../i18n/buildMaps';

export interface FeedItem {
  title: string;
  link: string;
  description: string;
  pubDate: Date;
  customData: string;
  content?: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** RFC 822 with the issue's own offset, which @astrojs/rss would rewrite to UTC. */
export function toRfc822Local(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})([+-]\d{2}:?\d{2}|Z)?/.exec(iso);
  if (!m) return iso;
  const [, y, mo, d, hh, mi, ss, offset] = m;
  const tz = !offset || offset === 'Z' ? 'GMT' : offset.replace(':', '');
  const weekday = DAYS[new Date(+y, +mo - 1, +d).getDay()];
  return `${weekday}, ${String(+d).padStart(2, '0')} ${MONTHS[+mo - 1]} ${y} ${hh}:${mi}:${ss} ${tz}`;
}

export async function buildLocalizedNewsletterItems(locale: string): Promise<FeedItem[]> {
  const issues = (await getCollection('newsletterTranslations'))
    .filter((n) => n.data.status !== 'draft' && n.id.startsWith(`${locale}/`))
    .sort((a, b) => b.data.created.localeCompare(a.data.created));

  const linkFor = (slug: string) => `${siteConfig.basePath}/${locale}/news/${slug}/`;

  if (issues.length === 0) {
    return Object.entries(wholeNewsletters()[locale] ?? {})
      .filter(([, issue]) => issue.status !== 'draft')
      .sort((a, b) => b[1].created.localeCompare(a[1].created))
      .map(([slug, issue]) => ({
        title: issue.title,
        link: linkFor(slug),
        description: issue.summary,
        pubDate: new Date(issue.created),
        customData: `<pubDate>${toRfc822Local(issue.created)}</pubDate>`,
      }));
  }

  const [articles, concepts, faqs, resources] = await Promise.all([
    getCollection('articles'),
    getCollection('concepts'),
    getCollection('faqs'),
    getCollection('resources'),
  ]);
  const titles: Record<string, string> = {};
  for (const list of [articles, concepts, faqs, resources]) {
    for (const p of list) titles[p.id.replace('.md', '')] = p.data.title;
  }
  const slugs = (list: { id: string }[]) => new Set(list.map((p) => p.id.replace('.md', '')));
  const articleSlugs = slugs(articles);
  const conceptSlugs = slugs(concepts);
  const faqSlugs = slugs(faqs);
  const resourceSlugs = slugs(resources);

  return Promise.all(
    issues.map(async (n) => {
      const { html: rawHtml } = renderMarkdown(n.body ?? '', {
        pageTitle: n.data.title,
        articleSlugs,
        conceptSlugs,
        faqSlugs,
        resourceSlugs,
        titles,
      });
      const slug = n.id.split('/').pop()!.replace(/\.md$/, '');
      return {
        title: n.data.title,
        link: linkFor(slug),
        description: n.data.summary,
        pubDate: new Date(n.data.created),
        customData: `<pubDate>${toRfc822Local(n.data.created)}</pubDate>`,
        content: rawHtml
          .replaceAll('{{editor.name}}', siteConfig.editor.name)
          .replaceAll('{{editor.contactUrl}}', siteConfig.editor.contactUrl),
      };
    }),
  );
}

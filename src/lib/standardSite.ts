// Shared by Astro and the dependency-free publisher. These are public identifiers.
// Never give the Astro build the publisher's app password.
import config from '../../site.config.json' with { type: 'json' };

export const { did, handle, keys, since } = config.standardSite;
export const enabled = process.env.AIED_ATPROTO === 'true';
export const channels = ['site', 'news', 'audio'] as const;
export type Channel = typeof channels[number];
export const publication = 'site.standard.publication';
export const documentType = 'site.standard.document';
export const base = config.url.replace(/\/+$/, '');
export const tidPattern = /^[2-7a-j][2-7a-z]{12}$/;
const names = {
  // Bluesky uses the publication name as the homepage card title.
  site: config.name,
  news: 'AIEd Research Weekly Update',
  audio: 'AIEd Audio',
};
const descriptions = {
  site: 'A free, searchable guide to research on AI in education, with study summaries, key concepts, practical advice, and tools for educators.',
  news: 'A weekly brief on what new AI research means for teaching, learning and educational design.',
  audio: 'Podcast episodes and readings of the AIEd Research Weekly Update.',
};

export function publicationFor(channel: Channel) {
  const url = base + (channel === 'site' ? '' : '/' + channel);
  const uri = `at://${did}/${publication}/${keys[channel]}`;
  const { origin, pathname } = new URL(url);
  return {
    uri, name: names[channel], description: descriptions[channel], url,
    verification: `${origin}/.well-known/${publication}${pathname}`,
    webnerd: `https://webnerd.ai/subscribe?publication=${encodeURIComponent(uri)}`,
    leaflet: `https://leaflet.pub/subscribe/${did}/${keys[channel]}`,
  };
}

// Bluesky treats a lone publication link as a card for the publication itself.
// Only its landing page and documents in the manifest should advertise it.
export function publicationLink(channel: Channel, pageUrl: string, documentUri?: string) {
  const pub = publicationFor(channel);
  const isLandingPage = pageUrl.replace(/\/$/, '') === pub.url;
  return isLandingPage || documentUri ? pub.uri : undefined;
}

// A durable TID per document. Preserve the authored timestamp and distribute
// same-second releases across microseconds and clock IDs using the canonical
// path. The manifest rejects a duplicate before any record can be written.
export function documentKey(route: string, created: string): string {
  const millis = Date.parse(created);
  if (!Number.isSafeInteger(millis) || millis < 0) throw new Error(`Invalid date for ${route}`);
  let hash = 0;
  for (const char of route) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  let bits = BigInt(millis) * 1024000n + BigInt(hash % 1024000);
  let key = '';
  for (let digit = 0; digit < 13; digit++, bits >>= 5n) {
    key = '234567abcdefghijklmnopqrstuvwxyz'[Number(bits & 31n)] + key;
  }
  if (bits || !tidPattern.test(key)) throw new Error(`Date outside TID range: ${created}`);
  return key;
}

export function channelFor(route: string): Channel {
  if (/^\/news(?:\/|$)/.test(route)) return 'news';
  if (/^\/audio(?:\/|$)/.test(route)) return 'audio';
  return 'site';
}

export type Entry = {
  channel: Channel;
  path: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
};

export function documentFor(entry: Entry) {
  const { channel, path, title, description, publishedAt, updatedAt } = entry;
  const pub = publicationFor(channel);
  const route = pub.url.slice(base.length) + path;
  const key = documentKey(route, publishedAt);
  return {
    route,
    uri: `at://${did}/${documentType}/${key}`,
    record: {
      $type: documentType, site: pub.uri, path, title, description, publishedAt,
      ...(updatedAt && updatedAt > publishedAt ? { updatedAt } : {}),
    },
  };
}

export type Change = { title: string; route: string; kind: string; when: string; revised: boolean };
type Page = { id: string; data: { title: string; created: string; updated?: string; status?: string } };

// The journal uses each author's calendar day, including an Eastern evening
// whose UTC timestamp falls on the next date. Show a same-day edit only once.
export function changesByDay(groups: Array<[string, string, Page[]]>, start = since) {
  const days = new Map<string, Change[]>();
  for (const [section, kind, pages] of groups) {
    for (const { id, data } of pages) {
      if (data.status === 'draft') continue;
      const route = `/${section}/${id.replace(/\.md$/, '')}/`;
      const dates = [data.created];
      if (data.updated && Date.parse(data.updated) > Date.parse(data.created)) {
        if (data.created.slice(0, 10) === data.updated.slice(0, 10)) dates[0] = data.updated;
        else dates.push(data.updated);
      }
      dates.forEach((stamp, i) => {
        const day = stamp.slice(0, 10);
        if (day < start) return;
        const items = days.get(day) ?? [];
        items.push({ title: data.title, route, kind, when: new Date(stamp).toISOString(), revised: i > 0 });
        days.set(day, items);
      });
    }
  }
  for (const items of days.values()) {
    items.sort((a, b) => b.when.localeCompare(a.when) || a.route.localeCompare(b.route));
  }
  return days;
}

export function dayEntry(day: string, items: Change[]): Entry {
  const added = items.filter(item => !item.revised).length;
  const counts = `${added} new, ${items.length - added} revised`;
  return {
    channel: 'site', path: `/journal/${day}/`, title: `AIEd changes for ${day}`,
    description: `${counts}. ${items.slice(0, 3).map(item => item.title).join(' • ')}`,
    // Stable even when an earlier addition is backdated or a revision moves.
    publishedAt: `${day}T00:00:00.000Z`, updatedAt: items[0]?.when,
  };
}

/** Input is the direct children of the rendered FAQ, before any controls are inserted.
 * Half-open ranges keep native heading IDs and allow a whole role and a handout
 * to share nodes without moving or duplicating the live Markdown. */
export interface Row {
  depth: number;
  id: string;
  text: string;
  content: boolean;
}

export function endOfSection(rows: Row[], at: number) {
  let end = at + 1;
  while (end < rows.length && (!rows[end].depth || rows[end].depth > rows[at].depth)) end++;
  return end;
}

export function isMarker(text: string, prefix: string) {
  return text.trim().startsWith(prefix) && text.trim().length > prefix.length;
}

export function handoutSections(rows: Row[], prefix: string, page: string) {
  const result: { start: number; end: number; parent: number }[] = [];
  const titles = new Set<string>();
  let parent = -1;
  let until = 0;
  rows.forEach(({ text, id, depth }, start) => {
    if (depth === 1 || depth === 2) parent = depth === 2 ? start : -1;
    if ((depth !== 2 && depth !== 3) || !isMarker(text, prefix)) return;
    const end = endOfSection(rows, start);
    const key = text.trim().normalize().toLowerCase();
    const issue = !id ? 'missing ID' : start < until ? 'overlap' : titles.has(key) ?
      'duplicate title' : !rows.slice(start + 1, end).some(r => r.content) ? 'empty body' : '';
    if (issue) throw new Error(page + ' — ' + issue + ' in handout "' + text + '"');
    titles.add(key);
    until = end;
    result.push({ start, end, parent: depth === 3 ? parent : -1 });
  });
  return result;
}

/** Save fragment-only links when the target travels with the selection. */
export function handoutLink(href: string, source: string, ids: Set<string>) {
  try {
    const url = new URL(href, source);
    if (!['https:', 'http:', 'mailto:'].includes(url.protocol)) return '';
    if (url.hash && url.href.split('#')[0] === source && ids.has(decodeURIComponent(url.hash.slice(1)))) {
      return url.hash;
    }
    return url.href;
  } catch {
    return '';
  }
}

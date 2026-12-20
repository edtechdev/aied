// Shared by social previews and structured data. With a title map, use the
// visible text for both [[page]] and [[page|label]] links.
export function firstParagraph(body: string, titles?: Record<string, string>): string {
  const text = body.replace(/^#\s+.*$/m, '').trim();
  const para = text.split(/\n\s*\n/)[0] || '';
  return para
    .replace(/\[\[([^\]|]+)(?:\|(.+?))?\]\]/g, (_, slug, label) =>
      titles ? label || titles[slug] || slug.replaceAll('-', ' ') : slug)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 500);
}

// Many FAQs open with a scenario. Prefer the practical answer below it.
export function faqLead(body: string): string {
  const heading = /^##[ \t]+(?:The short version|If you only have a minute|(?:The )?short answer)[ \t]*$/im;
  const answer = body.split(heading, 2)[1]?.trim() || body;
  const [lead, next] = answer.trim().split(/\n\s*\n/, 2)
    .map(block => block.replace(/^[ \t]*(?:[-+] |(?:\*\*)?\d+\.(?:\*\*)?\s+)/gm, ''));
  // A short lead-in such as "Five rules cover most of it" needs the first rule.
  return lead.length < 50 && next && !next.startsWith('#') ? lead + ' ' + next : lead;
}

// Keep previews below Bluesky's truncation point. Prefer whole sentences.
const limit = 195;
const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });
export function previewDescription(source: string, titles: Record<string, string> = {}) {
  const prose = source.replace(/^#{1,6}[ \t]+.*$/gm, '').replace(/<\/?[a-z][^>]*>/gi, '').replace(/`/g, '');
  const text = firstParagraph(prose, titles);
  if (text.length <= limit) return text || undefined;
  let end = 0;
  for (const { index, segment } of sentences.segment(text)) {
    if (index + segment.trimEnd().length > limit) break;
    if (!/\b(?:et al|e\.g|i\.e)\.\s*$/i.test(segment)) end = index + segment.trimEnd().length;
  }
  if (end >= 40) return text.slice(0, end);
  // Long definitions and one-sentence resource summaries often include a
  // list of examples. Stop before an unfinished aside or at a clause break.
  const words = text.slice(0, limit - 1).replace(/\s+\S*$/, '');
  const clause = words.match(/^.{90,}(?=, |; | — )/)?.[0] ?? words;
  const excerpt = clause.replace(/\s*\([^()]*$/, '');
  return (excerpt.length >= 40 ? excerpt : words).replace(/[,:;–—\s]+$/, '') + '…';
}

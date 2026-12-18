// node --experimental-strip-types --test tests/handouts/sections.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { handoutLink, handoutSections, endOfSection } from '../../src/lib/handoutSections.ts';
import { TAKEAWAY_AUDIENCES } from '../../src/data/takeawayAudiences.ts';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const ui = JSON.parse(read('../../src/i18n/handouts.json'));
const rows = md => md.split(/\n\n+/).map(block => {
  const h = block.match(/^(#{1,6}) (.+)$/);
  const text = h ? h[2] : block;
  return { text, depth: h?.[1].length || 0, content: !h && !!block.trim(),
    id: h ? text.toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-') || 'rtl' : '' };
});
for (const c of JSON.parse(read('./cases.json'))) {
  test(c.case, () => {
    const r = rows(c.source);
    const ranges = () => handoutSections(r, ui[c.locale].prefix, c.case);
    if (c.error) return assert.throws(ranges, new RegExp(c.error));
    assert.deepEqual(ranges().map(x => r[x.start].text), c.expected);
    if (c.expected.length === 2) {
      assert.deepEqual(ranges().map(x => [x.start, x.end, x.parent]), [[0, 4, -1], [5, 7, 4]]);
    }
  });
}

test('eight handouts keep their original audience URLs and filenames', () => {
  const md = read('../../content/en/faqs/takeaways.md');
  const r = rows(md);
  const cards = handoutSections(r, ui.en.prefix, 'takeaways');
  assert.equal(cards.length, 8);
  assert.equal(new Set(TAKEAWAY_AUDIENCES.map(a => a.handout)).size, 8);
  cards.forEach(({start, end, parent}, i) => {
    const role = TAKEAWAY_AUDIENCES[i];
    assert.equal(role.fragment, r[parent].id);
    assert.equal(role.handout, 'aied-' + role.key + '-takeaways.html');
    assert.equal(r[start].depth, 3);
    assert.ok(md.includes('](#' + r[start].id + ')'));
    assert.ok(end < endOfSection(r, parent));
    assert.equal(r[end].depth, 3);
  });
});

test('one inclusion sheet contains all three audiences and the message', () => {
  const r = rows(read('../../content/en/faqs/ai-inclusive-equitable-teaching.md'));
  const cards = handoutSections(r, ui.en.prefix, 'inclusion');
  assert.equal(cards.length, 1);
  const body = r.slice(cards[0].start, cards[0].end);
  assert.equal(body.filter(x => x.depth === 3).length, 3);
  assert.match(body.at(-1).text, /same grading criteria/);
});

test('standalone links keep only in-sheet jumps local', () => {
  const from = 'https://example.edu/aied/faqs/test/';
  const link = href => handoutLink(href, from, new Set(['demo']));
  assert.equal(link('#demo'), '#demo');
  assert.equal(link('#outside'), from + '#outside');
  assert.equal(link('/aied/concepts/help/'), 'https://example.edu/aied/concepts/help/');
  assert.equal(link('javascript:void(0)'), '');
});

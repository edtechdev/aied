import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { faqLead, previewDescription } from '../src/lib/linkPreview.ts';
import {
  base, channelFor, changesByDay, channels, dayEntry, did, documentFor, documentKey,
  documentType, keys, publication, publicationFor, publicationLink, tidPattern,
} from '../src/lib/standardSite.ts';
import { pending, publish, records } from '../tooling/scripts/standard-site.mjs';

const issue = {
  channel: 'news', path: '/2026-12-19/', title: 'Weekly update', description: 'A summary',
  publishedAt: '2026-12-19T06:00:00.000Z',
};
const reading = { ...issue, channel: 'audio', path: '/readings/2026-12-19/' };
const targets = records({ did, entries: [issue, reading] });

test('three publications, their path-scoped root proofs and the exact two reader intents', () => {
  assert.equal(new Set(channels.map(c => publicationFor(c).uri)).size, 3);
  for (const channel of channels) {
    const pub = publicationFor(channel);
    const suffix = channel === 'site' ? '' : '/' + channel;
    assert.equal(pub.url, base + suffix);
    assert.equal(pub.verification, 'https://edtechdev.github.io/.well-known/site.standard.publication/aied' + suffix);
    assert.match(keys[channel], tidPattern);
    assert.equal(new URL(pub.webnerd).searchParams.get('publication'), pub.uri);
    assert.equal(pub.leaflet, `https://leaflet.pub/subscribe/${did}/${keys[channel]}`);
    assert.equal(channelFor(suffix + '/'), channel);
  }
  assert.equal(channelFor('/news/2026-12-19'), 'news');
  assert.equal(channelFor('/audio/readings/2026-12-19'), 'audio');
  assert.equal(channelFor('/journal/2026-12-19'), 'site');
  assert.equal(channelFor('/newsroom'), 'site');
});

test('the homepage card uses the site name without replacing the publication', async () => {
  const cfg = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url)));
  const home = targets.find(t => t.route === '/');
  assert.equal(home.record.name, cfg.name);
  const uri = `at://${did}/${publication}/${keys.site}`;
  const previous = { ...home.record, name: 'AIEd site changes' };
  const saved = new Map([[uri, { uri, cid: 'previous', value: previous }]]);
  const updates = pending([home], saved);
  assert.equal(updates.length, 1);
  assert.equal(updates[0].uri, uri);
  assert.equal(updates[0].swapRecord, 'previous');
  assert.deepEqual(updates[0].record, { ...previous, name: cfg.name });
});

test('only landing pages and published documents advertise a publication to Bluesky', () => {
  for (const channel of channels) {
    const pub = publicationFor(channel);
    assert.equal(publicationLink(channel, pub.url + '/'), pub.uri);
    assert.equal(publicationLink(channel, pub.url), pub.uri);
  }
  for (const route of ['/articles/a-study/', '/concepts/ai/', '/faqs/ai/', '/resources/a-tool/',
    '/journal/', '/news/unpublished/', '/audio/unpublished/', '/es/']) {
    assert.equal(publicationLink(channelFor(route), base + route), undefined, route);
  }
  for (const entry of [issue, reading, { ...issue, channel: 'site', path: '/journal/2026-12-19/' }]) {
    const { route, uri, record } = documentFor(entry);
    assert.equal(publicationLink(channelFor(route), base + route, uri), record.site);
  }
});

test('ordinary previews keep labels and omit headings, markup and link targets', () => {
  const concept = '> **OCR** turns [[text-recognition|images]] into [[editable-text]].\n\n## More';
  assert.equal(previewDescription(concept, { 'editable-text': 'editable text' }),
    'OCR turns images into editable text.');
  assert.equal(previewDescription('A guide to [rubrics](/aied/concepts/rubrics/).'), 'A guide to rubrics.');
  assert.equal(previewDescription('Browse <strong>AI tools</strong> for teachers.'), 'Browse AI tools for teachers.');
  assert.equal(previewDescription('## Heading only'), undefined);
});

test('FAQ previews prefer the short answer, with a fallback to the opening paragraph', () => {
  const answer = 'Ask the student to explain the work and compare it with an earlier draft.';
  for (const heading of ['The short version', 'If you only have a minute']) {
    const body = 'Opening scenario.\n\n## ' + heading + '\n\n**1.** ' + answer + '\n\n**2.** More.';
    assert.equal(previewDescription(faqLead(body)), answer);
  }
  assert.equal(previewDescription(faqLead('Five rules.\n\n1. Check the source.')), 'Five rules. Check the source.');
  assert.equal(previewDescription(faqLead(answer + '\n\n## Next steps')), answer);
});

test('short previews stop at a sentence or word boundary and avoid incomplete parentheses', () => {
  const sentence = 'Students can practice giving feedback on a sample of work.';
  const long = 'another example '.repeat(25);
  assert.equal(previewDescription(sentence + ' They can then try ' + long), sentence);
  const lead = 'Students can use the tool for feedback on multiple activities';
  assert.equal(previewDescription(lead + ' (including ' + long + ').'), lead + '…');
  const citation = previewDescription(lead + ' according to Smith et al. (2026) who investigated ' + long);
  assert.match(citation, /Smith et al\. \(2026\).* (another|example)…$/);
  assert.ok(citation.length < 200);
});

test('a same-time issue, reading and two episodes have distinct, stable TIDs', () => {
  const episodes = ['alpha', 'beta'].map(slug => ({ ...reading, path: `/${slug}/` }));
  const docs = [issue, reading, ...episodes].map(documentFor);
  assert.equal(new Set(docs.map(d => d.uri)).size, 4);
  for (const { route, record, uri } of docs) {
    const key = uri.split('/').at(-1);
    assert.match(key, tidPattern);
    assert.equal(key, documentKey(route, issue.publishedAt));
    assert.equal(publicationFor(channelFor(route)).url + record.path, base + route);
  }
  assert.equal(documentFor({ ...issue, title: 'Edited' }).uri, docs[0].uri);
});

test('daily lists respect local dates, revisions, the start date and draft status', () => {
  const created = '2026-12-18T23:00:00-05:00';
  const updated = '2026-12-19T01:00:00-05:00';
  const data = { created, updated, title: 'Test' };
  const groups = [['news', 'Newsletter', [
    { id: 'a.md', data }, { id: 'draft', data: { ...data, status: 'draft' } },
    { id: 'b', data: { ...data, updated: '2026-12-18T23:45:00-05:00' } },
  ]]];
  const days = changesByDay(groups, '2026-12-18');
  assert.equal(days.get('2026-12-18').length, 2);
  assert.deepEqual(days.get('2026-12-19').map(x => x.route), ['/news/a/']);
  assert.equal(changesByDay(groups, '2026-12-19').size, 1);
  const entry = dayEntry('2026-12-19', days.get('2026-12-19'));
  assert.match(entry.description, /0 new, 1 revised/);
  assert.equal(entry.updatedAt, '2026-12-19T06:00:00.000Z');
});

test('reject invalid manifests, path escapes, duplicate routes and wrong accounts', () => {
  for (const bad of [ { enabled: false }, { did: 'other', entries: [issue] },
    { did, entries: [issue, issue] }, { did, entries: [{ ...issue, path: '/../unrelated/' }] }]) {
    assert.throws(() => records(bad));
  }
});

test('publish in dependency order, skip unchanged records and protect concurrent edits', async () => {
  const saved = new Map();
  const writes = pending(targets, saved);
  assert.deepEqual(writes.map(w => w.collection), [publication, publication, publication, documentType, documentType]);
  await publish(writes, 'dummy', async (method, body, token) => {
    if (method === 'server.createSession') return { did, accessJwt: 'session' };
    assert.equal(method, 'repo.putRecord');
    assert.equal(body.swapRecord, null);
    assert.equal(token, 'session');
    const uri = `at://${body.repo}/${body.collection}/${body.rkey}`;
    saved.set(uri, { uri, cid: 'v1', value: { ...body.record, extra: true } });
    return { uri };
  });
  assert.equal(pending(targets, saved).length, 0);
  await publish([], undefined, () => assert.fail('no-op must not log in'));
  const edited = records({ did, entries: [{ ...issue, title: 'Revision' }] });
  const changes = pending(edited, saved);
  assert.equal(changes.length, 1);
  assert.equal(changes[0].swapRecord, 'v1');
  assert.equal(changes[0].record.extra, true);
  saved.get(targets[0].uri).value.url = 'https://example.org';
  assert.throws(() => pending(targets, saved), /conflict/);
});

test('no password or wrong session DID prevents writes', async () => {
  const changes = pending(targets, new Map());
  await assert.rejects(publish(changes, ''), /ATPROTO_APP_PASSWORD/);
  await assert.rejects(publish(changes, 'dummy', async method => {
    assert.equal(method, 'server.createSession');
    return { did: 'other', accessJwt: 'bad' };
  }), /Unexpected account/);
});

test('the editor and contributor links point to the same Bluesky profile', async () => {
  const cfg = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url)));
  const url = 'https://bsky.app/profile/' + cfg.standardSite.handle;
  assert.equal(cfg.editor.contactUrl, url);
  assert.equal(cfg.contributors.find(p => p.id === 'editor').contactUrl, url);
});

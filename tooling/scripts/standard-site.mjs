// npm run atproto -- plan [../edtechdev.github.io] | verify | publish --write
// Node 22.24+, no npm dependencies. Only the last command may authenticate.
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import {
  base, channels, did, handle, documentFor, documentType, publication, publicationFor, tidPattern,
} from '../../src/lib/standardSite.ts';

const service = 'https://bsky.social/xrpc/com.atproto.';
const pubs = channels.map(publicationFor);
const digest = text => createHash('sha256').update(text).digest('hex');
const localManifest = () => readFile('dist/standard-site.json', 'utf8');

export function records(manifest) {
  if (manifest.did !== did || !Array.isArray(manifest.entries) || !manifest.entries.length) {
    throw new Error('Expected an enabled build for the configured DID. Build with AIED_ATPROTO=true.');
  }
  const result = pubs.map(({ uri, url, name, description }) => ({
    uri, route: url.slice(base.length) + '/', record: { $type: publication, url, name, description },
  }));
  for (const entry of manifest.entries) {
    const { channel, path, publishedAt, updatedAt, title, description } = entry;
    const patterns = {
      site: /^\/journal\/\d{4}-\d{2}-\d{2}\/$/,
      news: /^\/\d{4}-\d{2}-\d{2}\/$/,
      audio: /^\/(?:readings\/)?[a-z0-9-]+\/$/,
    };
    if (!channels.includes(channel) || !patterns[channel].test(path)
        || typeof title !== 'string' || !title.trim() || [...title].length > 500
        || typeof description !== 'string' || [...description].length > 3000
        || new Date(publishedAt).toISOString() !== publishedAt
        || (updatedAt && new Date(updatedAt).toISOString() !== updatedAt)) {
      throw new Error(`Invalid Standard.site entry: ${path}`);
    }
    result.push(documentFor(entry));
  }
  const ids = new Set();
  const routes = new Set();
  for (const { uri, route } of result) {
    if (!tidPattern.test(uri.split('/').at(-1)) || ids.has(uri) || routes.has(route)) {
      throw new Error(`Invalid or duplicate key/route: ${uri} ${route}`);
    }
    ids.add(uri);
    routes.add(route);
  }
  return result;
}

async function getText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.text();
}

async function verifyRoot(root) {
  for (const { verification, uri } of pubs) {
    const value = root
      ? await readFile(join(root, new URL(verification).pathname, 'index.html'), 'utf8')
      : await getText(verification);
    if (value.trim() !== uri) throw new Error(`Wrong publication at ${verification} (expected ${uri})`);
  }
}

async function verifyPages(targets, local) {
  for (const { uri, route, record } of targets) {
    const html = local ? await readFile(join('dist', route, 'index.html'), 'utf8') : await getText(base + route);
    const head = html.split('</head>')[0];
    if (!head.includes(`rel="${record.$type}" href="${uri}"`)
        || (record.site && !head.includes(`rel="${publication}" href="${record.site}"`))) {
      throw new Error(`Missing verification link on ${route}`);
    }
    if (record.$type === publication) {
      const pub = pubs.find(p => p.uri === uri);
      const first = head.match(/<link\b[^>]*type="application\/rss\+xml"[^>]*href="([^"]+)"/)?.[1];
      if (!first || new URL(first, base).href !== pub.url + '/rss.xml'
          || !html.includes(pub.webnerd) || !html.includes(pub.leaflet)) {
        throw new Error(`Check RSS discovery and reader buttons on ${route}`);
      }
    }
  }
}

async function liveManifest(expected) {
  for (let attempt = 0; ; attempt++) {
    try {
      const text = await getText(`${base}/standard-site.json`);
      if (!expected || digest(text) === expected) return JSON.parse(text);
      throw new Error('Live metadata differs from this build. Check Pages deployment and caching.');
    } catch (error) {
      if (!expected || attempt === 6) throw error;
      await sleep(10000);
    }
  }
}

async function rpc(method, body, token) {
  const response = await fetch(service + method, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(30000),
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
  });
  // Never interpolate session responses, headers, passwords or tokens in errors.
  if (!response.ok) throw new Error(`${method} failed (HTTP ${response.status})`);
  return response.json();
}

async function existingRecords() {
  const existing = new Map();
  for (const collection of [publication, documentType]) {
    let cursor;
    do {
      const query = new URLSearchParams({ repo: did, collection, limit: '100' });
      if (cursor) query.set('cursor', cursor);
      const page = JSON.parse(await getText(`${service}repo.listRecords?${query}`));
      for (const item of page.records) existing.set(item.uri, item);
      cursor = page.cursor;
    } while (cursor);
  }
  return existing;
}

function identity(record) {
  return record.$type === publication ? record.url.replace(/\/+$/, '') : record.site + ' ' + record.path;
}

// Never delete records or replace a different publication/document at one of
// our keys. Preserve optional fields (icons, themes, etc.) added by other tools.
export function pending(targets, existing) {
  const byIdentity = new Map([...existing.values()].map(row => [identity(row.value), row.uri]));
  return targets.flatMap(({ uri, record }) => {
    const old = existing.get(uri);
    const other = byIdentity.get(identity(record));
    if ((other && other !== uri) || (old && identity(old.value) !== identity(record))) {
      throw new Error(`Record conflict for ${uri}. Inspect existing keys before publishing.`);
    }
    if (old && Object.entries(record).every(([k, v]) => old.value[k] === v)) return [];
    return [{ uri, repo: did, collection: record.$type, rkey: uri.split('/').at(-1),
      record: { ...old?.value, ...record }, swapRecord: old?.cid ?? null }];
  });
}

export async function publish(changes, password, call = rpc) {
  if (!changes.length) return;
  if (!password) throw new Error('Set ATPROTO_APP_PASSWORD to a dedicated Bluesky app password.');
  const session = await call('server.createSession', { identifier: handle, password });
  if (session.did !== did || !session.accessJwt) throw new Error('Unexpected account. No records written.');
  for (const { uri, ...input } of changes) {
    const saved = await call('repo.putRecord', input, session.accessJwt);
    if (saved.uri !== uri) throw new Error(`Unexpected write result for ${uri}`);
    if (call === rpc) console.log(`Saved ${uri}`);
  }
}

async function main([command = 'plan', option, ...extra]) {
  const local = command === 'plan';
  const write = command === 'publish' && option === '--write';
  if (extra.length || !(local || write || (command === 'verify' && !option))) {
    throw new Error('Usage: npm run atproto -- plan [root-directory] | verify | publish --write');
  }
  const expected = write && (process.env.AIED_MANIFEST_SHA256 || digest(await localManifest()));
  const manifest = local ? JSON.parse(await localManifest()) : await liveManifest(expected);
  const targets = records(manifest);
  for (const pub of pubs) {
    const count = targets.filter(t => t.record.site === pub.uri).length;
    console.log(`${pub.name} (${count} documents): ${pub.uri}`);
  }
  if (!local || option) await verifyRoot(option && local ? option : undefined);
  // Check every page in dist. Online, sample the latest document in each
  // channel as well as the three publication homes, keeping request volume low.
  const sample = pubs.flatMap(pub => [
    targets.find(t => t.uri === pub.uri), targets.findLast(t => t.record.site === pub.uri),
  ]).filter(Boolean);
  await verifyPages(local ? targets : sample, local);
  if (local) return console.log('Local checks passed. No account access or writes.');
  const changes = pending(targets, await existingRecords());
  console.log(`${changes.length} new or changed records.`);
  if (write) await publish(changes, process.env.ATPROTO_APP_PASSWORD);
  else if (changes.length) throw new Error('Live records differ from the published site.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}

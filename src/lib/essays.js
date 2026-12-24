// Gathers Substack posts when the site is built: the saved list, then what the
// live site already shows, then the newest posts from Substack.
import { XMLParser } from 'fast-xml-parser';
import backup from '../data/essays-backup.json';
import { site } from './site.js';

const slugOf = (url) => new URL(url).pathname.split('/').filter(Boolean).pop();

const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
    if (e[0] !== '#') return named[e] ?? m;
    return String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1));
  });
const text = (html) =>
  decode(html.replace(/<a[^>]*class="footnote-anchor"[\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

/** The first real paragraph, skipping notices and "this is part 3 of" lines. */
function opening(html = '') {
  const body = html.replace(/<div class="callout-block"[\s\S]*?<\/div>/g, '');
  for (const [, p] of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)) {
    const t = text(p);
    if (t.length < 60 || t.endsWith(':') || /^(NOW|Update|This is the|If you enjoy|Subscribe|Want )/.test(t)) continue;
    if (t.length <= 170) return `“${t}”`;
    return `“${t.slice(0, 160).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…”`;
  }
}

const toPost = (i) => ({
  slug: slugOf(i.link),
  title: text(String(i.title)),
  summary: text(String(i.description ?? '')),
  date: i.date,
  href: i.link,
  excerpt: opening(i.content),
});

async function get(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: { 'user-agent': 'Mozilla/5.0 (personal site build)' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

const feed = `${site.substack}/feed`;
const live = process.env.SITE_URL && `${process.env.SITE_URL}${process.env.BASE_PATH ?? ''}/essays.json`;

const sources = {
  // Everything the site already lists, so older posts never drop off.
  'the live site': async () => (live ? (await get(live)).json() : []),
  'the Substack feed': async () => {
    const xml = new XMLParser({ processEntities: false }).parse(await (await get(process.env.FEED_URL || feed)).text());
    return [xml.rss.channel.item ?? []].flat().map((i) =>
      toPost({ ...i, date: new Date(i.pubDate).toISOString().slice(0, 10), content: i['content:encoded'] }));
  },
  // Substack often refuses requests from build servers. This relay reads the same public feed.
  'the feed relay': async () => {
    const relay = process.env.RELAY_URL || `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed)}`;
    const data = await (await get(relay)).json();
    if (data.status !== 'ok') throw new Error(data.message || 'no answer');
    return data.items.map((i) => toPost({ ...i, date: i.pubDate.slice(0, 10) }));
  },
};

async function read(name) {
  try {
    const posts = (await sources[name]()).filter((p) => p.href.startsWith(`${site.substack}/`));
    console.log(`[essays] ${posts.length} posts from ${name}`);
    return posts;
  } catch (e) {
    console.warn(`[essays] could not read ${name}: ${e.message}`);
    return [];
  }
}

const known = await read('the live site');
let latest = await read('the Substack feed');
if (!latest.length) latest = await read('the feed relay');

const saved = new Map(backup.map((p) => [p.slug, p]));
const merged = new Map(saved);
for (const p of [...known, ...latest]) {
  // A hand-picked excerpt in the saved list beats the automatic one.
  merged.set(p.slug, { ...p, excerpt: saved.get(p.slug)?.excerpt || p.excerpt });
}
export const allPosts = [...merged.values()];
console.log(`[essays] ${allPosts.length} posts in all`);

/** Every essay, newest first, in the same shape as an item in site.yaml. */
export const essays = [...allPosts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .filter((p) => !site.essays?.[p.slug]?.hide)
  .map((p) => ({
    line: 'W', kind: 'Essay', year: p.date.slice(0, 4), cta: 'Read on Substack',
    art: 'track', colors: ['#E4382F', '#111111'],
    ...p,  ...site.essays?.[p.slug],
  }));

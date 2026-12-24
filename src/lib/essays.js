// Reads the Substack feed when the site is built. The feed only carries recent
// posts and can be unreachable, so it is merged over a saved list.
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

async function fromFeed() {
  try {
    const res = await fetch(process.env.FEED_URL || `${site.substack}/feed`, {
      signal: AbortSignal.timeout(15000),
      headers: { 'user-agent': 'Mozilla/5.0 (personal site build)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = new XMLParser({ processEntities: false }).parse(await res.text());
    const posts = [xml.rss.channel.item ?? []].flat().map((i) => ({
      slug: slugOf(i.link),
      title: text(String(i.title)),
      summary: text(String(i.description ?? '')),
      date: new Date(i.pubDate).toISOString().slice(0, 10),
      href: i.link,
      excerpt: opening(i['content:encoded']),
    }));
    console.log(`[essays] ${posts.length} posts from the Substack feed`);
    return posts;
  } catch (e) {
    console.warn(`[essays] Substack feed unavailable (${e.message}); using the saved list`);
    return [];
  }
}

const merged = new Map(backup.map((p) => [p.slug, p]));
for (const p of await fromFeed()) {
  const saved = merged.get(p.slug);
  // A hand-picked excerpt in the saved list beats the automatic one.
  merged.set(p.slug, { ...p, excerpt: saved?.excerpt || p.excerpt });
}

/** Every essay, newest first, in the same shape as an item in site.yaml. */
export const essays = [...merged.values()]
  .sort((a, b) => b.date.localeCompare(a.date))
  .filter((p) => !site.essays?.[p.slug]?.hide)
  .map((p) => ({
    line: 'W', kind: 'Essay', year: p.date.slice(0, 4), cta: 'Read on Substack',
    art: 'track', colors: ['#E4382F', '#111111'],
    ...p,  ...site.essays?.[p.slug],
  }));

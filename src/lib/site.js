import { parse } from 'yaml';
import raw from '../data/site.yaml?raw';
import courseRaw from '../data/course.yaml?raw';
import magazineRaw from '../data/magazine.yaml?raw';

export const site = parse(raw);
export const course = parse(courseRaw);
export const magazine = parse(magazineRaw);

export const lines = {
  W: { name: 'Writing', color: '#E4382F', light: '#FF9C94', ink: '#FFFFFF', href: '/writing' },
  P: { name: 'Projects', color: '#1D4FB5', light: '#9DB8FF', ink: '#FFFFFF', href: '/projects' },
  R: { name: 'Reading', color: '#12924A', light: '#8FE3B0', ink: '#FFFFFF', href: '/reading' },
  T: { name: 'Teaching', color: '#F6C500', light: '#FFE27A', ink: '#111111', href: '/teaching' },
};

for (const item of site.items) {
  if (!item.title) throw new Error('site.yaml: an item has no title');
  if (!lines[item.line]) throw new Error(`site.yaml: "${item.title}" needs a line of W, P, R or T`);
}

export const isPlaceholder = (v) => !v || /^\[.*\]$/.test(String(v).trim());

/** Turn an address from site.yaml into a usable href, or null if it isn't filled in. */
export function link(href) {
  if (isPlaceholder(href)) return null;
  if (!href.startsWith('/')) return href;
  if (process.env.SHOWCASE && /\.\w+$/.test(href)) return href.slice(1);
  if (process.env.SHOWCASE) return href === '/' ? 'index.html' : href.replace(/^\/([^#]+)/, '$1.html');
  return import.meta.env.BASE_URL.replace(/\/$/, '') + href;
}

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

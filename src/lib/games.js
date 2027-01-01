import { parse } from 'yaml';
import raw from '../data/games.yaml?raw';

const data = parse(raw);
const day = (d, options) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(new Date(d));

export const games = data.games.map((g) => {
  // YAML reads a bare yes or no as text, so accept either spelling and stop on anything else.
  const open = { yes: true, true: true, no: false, false: false }[String(g.open).trim().toLowerCase()];
  if (open === undefined) throw new Error(`games.yaml: "${g.book}" needs open: yes or open: no`);
  if (!g.date || isNaN(new Date(g.date))) throw new Error(`games.yaml: "${g.book}" needs a date like 2027-01-04`);
  return {
    ...g,
    open,
    href: `/games/${g.file}.html`,
    image: `/images/games/${g.file}.webp`,
    short: day(g.date, { month: 'short', day: 'numeric' }),
    long: day(g.date, { weekday: 'long', month: 'long', day: 'numeric' }),
  };
});

const byDate = [...games].sort((a, b) => String(a.date).localeCompare(String(b.date)));
export const openCount = games.filter((g) => g.open).length;
export const next = byDate.find((g) => !g.open);
// The most recent opening, while there are still some to come.
export const newest = next && byDate.filter((g) => g.open).pop();
export const title = data.title;
export const text = next ? `${data.text} ${data.textOpening}` : data.text;
export const progress = next ? `${openCount} open, ${games.length - openCount} to come. Next: ${next.long}` : 'All six are open';

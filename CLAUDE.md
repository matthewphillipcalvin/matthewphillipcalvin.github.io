# Matthew Calvin's website

Instructions for Claude when editing this site. It is live at
https://matthewphillipcalvin.com, on GitHub Pages. Pushing to `main` publishes it
automatically in a minute or two (`.github/workflows/deploy.yml`).

Start from the current version of `main`, never an old copy or zip. `README.md` has
the steps Matthew follows for his own edits. If you can't push, tell him: he may need
to connect GitHub to Claude, or give the Claude GitHub App access to this repository.

## Where things are

- `src/data/site.yaml`: projects, stories, talks, reading lists, links, status board,
  email, essay settings. Most edits happen here.
- `src/data/course.yaml`: the Great Books Course page.
- `src/data/games.yaml`: the book games page (`/book-games`) and its homepage panel. To
  open a game, change its `open: no` to `open: yes`. Only do this when Matthew says so,
  whatever the date. The games are in `public/games`, their pictures in
  `public/images/games`.
- `src/data/date-me.md`: the Date Me Doc. The page shows "under construction" until
  this has text.
- `src/stories/*.md`: the full text of his fiction.
- `public/files` and `public/images`: PDFs and pictures.
- `src/components/Art.astro`: the drawings used when a card has no image.
- `src/styles/global.css`: colours and layout.

## How it works

- To add something, add an entry under `items` in `site.yaml`. Lines are W Writing,
  P Projects, R Reading, T Teaching.
- A story needs a file in `src/stories` plus an entry with `line: W`,
  `group: fiction`, `story:` and `href: /stories/...`. `firstPublished` adds the
  "First published at" note, and `modified: true` inside it says the text has changed.
- Substack essays appear by themselves after a daily build. Substack blocks GitHub, so
  `src/lib/essays.js` falls back to a feed relay (rss2json). Don't remove that.
- A post that is really a talk goes under Teaching, with `hide: true` for it under
  `essays`.
- Write the email as `hello [at] matthewphillipcalvin [dot] com` in `site.yaml`. The
  page turns it into a normal link. Never put a personal address in this repository.

## Design rules

- The look is inspired by NYC subway signage: black bands, Helvetica-style type,
  coloured route circles, station tiles. Keep the existing colours and components.
- "Transfer to" (subway bar) lists pages on this site. "Transfer is also available to"
  (commuter-rail bar) lists other websites.
- Never use the MTA or Metro-North name, logo, line names or real letter and colour
  pairings as branding.
- It must work on phones, by keyboard and on touch screens. Text contrast should be at
  least 4.5:1, and images need alt text.
- No tracking scripts, and no new outside dependencies unless necessary.

## Working with Matthew

- Keep his wording exactly as written. Point out typos, but don't fix them unless he
  says so.
- Don't invent facts about him. Ask, or use a [BRACKETED PLACEHOLDER].
- The course title uses "(About!)", to match FractalU's listing. The live syllabus is
  linked in `course.yaml`. If the site and syllabus disagree, tell him.
- This repository and its history are public, so never commit drafts, private details
  or unpublished fiction.
- He isn't a developer. Explain things in plain language, and give click-by-click steps
  for anything he has to do himself.

## Before you finish

1. Run `npm ci` and `npm run build`, and fix any errors. Don't commit `node_modules`,
   `dist` or `.astro`.
2. Look at the changed pages at desktop and phone sizes, and check the links.
3. Tell him what will change and get his OK before pushing to `main`.
4. After pushing, check that the "Publish site" run succeeded and the change is live.

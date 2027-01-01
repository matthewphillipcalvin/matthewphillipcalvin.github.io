# Matthew Calvin

A static site built with Astro.

## Where things are

| To change | Edit |
| --- | --- |
| Projects, stories, reading lists, links, status board, email | `src/data/site.yaml` |
| The Great Books Course page | `src/data/course.yaml` |
| The book games page, and which games are open | `src/data/games.yaml` |
| The brochure and supplement PDFs | replace the files in `public/files`, keeping their names |
| The Date Me Doc | `src/data/date-me.md` |
| Colours and layout | `src/styles/global.css` |

You can edit any of these on github.com: open the file, click the pencil, then
"Commit changes". The site updates a minute or two later.

## Add a project

1. Open `src/data/site.yaml` and find the blank entry marked "A blank to copy".
2. Copy it, delete the `#` signs, and fill it in. Keep the spacing at the start of each line.
3. For a picture, upload it to `public/images` and add `image: my-picture.jpg` and
   `alt: what the picture shows`. Without one, the card uses a drawing.

It then appears on the homepage, the strip map and its line's page.

If something is mistyped, the build stops and the live site stays as it was.
The Actions tab on GitHub shows what went wrong.

## Open a book game

1. Open `src/data/games.yaml`, click the pencil, and find the book.
2. Change `open: no` to `open: yes` and click "Commit changes".

The games page and the homepage update a minute or two later.

## Add a story

1. In `src/stories`, add a file such as `my-story.md` with the text. Leave a blank
   line between paragraphs and put *asterisks* around italics.
2. In `src/data/site.yaml`, copy an existing story's entry. Set `story: my-story` and
   `href: /stories/my-story`. If it hasn't appeared anywhere else, delete the
   `firstPublished` line and the note disappears. If you've changed it since it was
   published, add `modified: true` to that line and the note says so.

## Add an essay

Publish it on Substack. The site checks your feed every morning. To see it
sooner, go to Actions > Publish site > Run workflow.

To change its picture, summary or excerpt, add it under `essays:` in `site.yaml`.

Substack sometimes blocks automated requests. If that happens the site still
builds, using the list in `src/data/essays-backup.json`. If a new post doesn't
appear, add it to that file by copying an entry.

## Put it online (GitHub Pages, free, all in the browser)

1. On github.com click + > New repository. Name it `yourusername.github.io`, choose
   Public, turn on "Add README", and create it.
2. Go to Settings > Pages. Under "Source" choose "GitHub Actions".
3. On the Code tab click Add file > Upload files. Drag in everything inside this
   folder (not the folder itself) and click "Commit changes".
4. Check that a folder called `.github` is in the list. If it isn't, click Add file >
   Create new file, name it `.github/workflows/deploy.yml`, paste in the text of that
   file from this folder, and commit.
5. Open the Actions tab. When "Publish site" turns green, the site is live at
   https://yourusername.github.io

GitHub pauses the morning check if the repository has had no changes for 60 days,
and emails you first. One click in the Actions tab turns it back on.

## Use your own domain

1. Buy the domain from any registrar.
2. In the repository, go to Settings > Pages > Custom domain, enter it, and save.
3. At your registrar, open the DNS settings and add:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | your-github-username.github.io |

4. Wait for the check on the Pages screen to pass. It can take up to a day.
5. Tick "Enforce HTTPS".
6. Run the workflow once more (Actions > Publish site > Run workflow) so every
   link uses the new address.

## An email address on your domain

These steps are for Namecheap, which includes free forwarding.

1. Go to Domain List > Manage > Advanced DNS. Under Mail Settings choose "Email
   Forwarding" and save.
2. On the Domain tab, find "Redirect Email" and click "Add Forwarder". Enter the name
   you want, such as `hello`, and your Gmail address, then click the checkmark.
3. Wait about an hour, then send a test from a different account, not your Gmail.
4. Change `email:` in `src/data/site.yaml` to `hello [at] yourdomain [dot] com`.

The website and email use different DNS records, so leave Mail Settings and the SPF
record alone when you connect the site.

## Run it on your computer (optional)

Install Node 22 or later, then `npm install` and `npm run dev`.

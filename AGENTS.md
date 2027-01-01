# Instructions for an AI agent

Read `HOW-IT-IS-MADE.md` first: it explains every file. This file lists the steps with the result to expect.
Stop and report when a result is different.

## Acceptance check (no account, needs Docker)

| Command | Expected |
| --- | --- |
| `npm test` | `pass 18`, `fail 0` |
| `npm run check` | `0 errors, 0 warnings` |
| `foliwake page check` | `8 page(s) checked: 0 error(s), 5 warning(s).`: without a linked site nobody can look the pictures up |
| `npm run pictures` | `18 pictures are in .foliwake/drafts: foliwake dev shows them.` |
| `foliwake dev --port 3000` (keep it running) | `content OK, no diagnostics` |
| `node tools/crawl.mjs http://127.0.0.1:3000 6` | `6 pages, 38 addresses, 0 problems` |

## Change a page

1. Edit `content/<name>.md`. Each part between two `---` lines is one section of the page: one block, or text.
2. Inside a block, link to a page only as `[text](cafe:<name>)`. Other links are refused there; put them outside
   blocks.
3. The opening hours are written on the home page, on the visit page and in the footer. Change all three:
   `npm test` compares them.
4. `content/how-this-is-made.md` is for visitors who are not developers: keep commands and file names in
   `HOW-IT-IS-MADE.md`. It repeats the espresso line of `content/menu.md`, and so does the example of the block
   `cafe-menu-line`. Change all three: `npm test` compares them.

## Add a page

1. Create `content/<name>.md` (or `content/journal/<name>.md` for a post) with a new `id` that starts with `cafe-`
   and `template: cafe`. Do not write a `path`.
2. Add a row for `<name>` to `content/data/cafe.json`: its `id`, `label` and address (`href`).
3. Link to it as `[text](cafe:<name>)`. Never write an address such as `/menu` in a block.
4. Raise the expected number of pages: `pages` in `package.json`, here, and in `HOW-IT-IS-MADE.md`.

## Photos

Pages name pictures of the media catalog, as in `asset:photos/bread`. To try a picture, save it in `.foliwake/drafts/`
under that name and look at the page in `foliwake dev`; `foliwake asset drafts` says which drafts were not sent yet. Send
one with `foliwake asset add` only when the person who asked you likes it.

The folder `pictures/` is the set for a copy of this site. Its photos come from Unsplash. Do not download photos unless
the person who asked you said so. `photos.json` lists which Unsplash photo each file is; `npm test` checks that it agrees
with the pages and the set.

## All checks at once

`npm run check:all` runs the checks above, starts the site and follows its links: what `.github/workflows/checks.yml`
runs on GitHub. `LINKS=no` leaves out the part that needs Docker.

## Publish on a local server

Follow sections 9 and 10 of `HOW-IT-IS-MADE.md`. Run `npm run pictures:send` before the first
preview. Without a terminal, the commands that ask need `--yes`,
and `foliwake publish` needs `--yes --with-code` when the preview has new code.
`foliwake preview` sends the files of `content/` as they are, but the code of the last commit: commit code first.

## Code rules

- At most 120 columns, one statement per line, small named functions. Comments give a reason, not a description.
- A block's name starts with `cafe-`, and it imports only `@foliwake/block-kit` and files of `cafe-*` blocks.
- Colours, sizes and the font come from the tokens at the top of `templates/cafe/cafe.css`. No inline styles.
- A page must be readable when its scripts do not run.
- Scripts, styles, fonts and pictures come from this repository only.

## Do not

- Do not edit `scripts/components.js`: it is the block loader as `foliwake create` wrote it.
- Do not publish, roll back or delete on a server unless the person who asked you said so.
- Do not commit keys, tokens or the folder `.foliwake/`.

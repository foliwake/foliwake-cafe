// What the engine cannot know about this repository: that its parts agree with each other.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { readWeek } from '../components/cafe-hours/hours.js';
import { nameOf, picturesOf } from '../tools/pictures.mjs';

const MAX_COLUMNS = 120;
const FROM_CREATE_FOLIWAKE = 'scripts/components.js'; // the block loader, kept as `foliwake create` wrote it
const CODE_FOLDERS = ['components', 'scripts', 'styles', 'templates', 'tests', 'tools'];
const FRAGMENTS = ['nav.md', 'footer.md'];
const DRAWN = ['map.png']; // drawn for this demo, from drawings/
const PHOTOS = 'photos/';
const IMAGE = /!\[[^\]]*\]\(([^)\s]+)/g;
const set = picturesOf(new URL('../pictures', import.meta.url).pathname);

const urlOf = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(urlOf(path), 'utf8');
const readJson = (path) => JSON.parse(read(path));
const pageFiles = readdirSync(urlOf('content/'), { recursive: true })
  .filter((file) => file.endsWith('.md') && !FRAGMENTS.includes(file));

/** The address a page gets from the rules of foliwake.config.json, which match the first rule that fits. */
function addressOf(file) {
  const { mappings } = readJson('foliwake.config.json').sites[0].sources[0];
  for (const { match, path } of mappings) {
    const pattern = new RegExp(`^${match.replace('.', '\\.').replace(/\{(\w+)\}/g, '(?<$1>[a-z0-9-]+)')}$`);
    const found = pattern.exec(file);
    if (found) return path.replace(/\{(\w+)\}/g, (_, name) => found.groups[name]);
  }
  return null;
}

function codeFiles() {
  return CODE_FOLDERS.flatMap((folder) => readdirSync(urlOf(`${folder}/`), { recursive: true })
    .map((file) => `${folder}/${file}`))
    .filter((file) => /\.(css|js|mjs)$/.test(file) && file !== FROM_CREATE_FOLIWAKE);
}

/** Every picture a page shows, as the page names it. */
function picturesShown() {
  return [...pageFiles, ...FRAGMENTS].flatMap((file) => [...read(`content/${file}`).matchAll(IMAGE)])
    .map(([, address]) => address);
}

test('every page has a row in the table of pages with its address, and every row has a page', () => {
  const rows = readJson('content/data/cafe.json');
  const pages = Object.fromEntries(pageFiles.map((file) => [file.split('/').pop().slice(0, -3), addressOf(file)]));
  assert.deepEqual(Object.fromEntries(rows.map(({ id, href }) => [id, href])), pages);
});

test('the hours on the home page, on the visit page and in the footer are the same week', () => {
  const today = /^- \*\*Today\*\* (.+)$/m.exec(read('content/index.md'))[1];
  const visit = /:::cafe-hours\n[^]*?((?:^- .+\n)+)/m.exec(read('content/visit.md'))[1];
  const footer = /^14 Mill Lane, on the corner by the bakery\. (.+)\.$/m.exec(read('content/footer.md'))[1];
  const week = readWeek([today]);
  assert.ok(week);
  assert.deepEqual(readWeek(visit.trim().split('\n').map((line) => line.slice(2))), week);
  assert.deepEqual(readWeek([footer]), week);
});

test('the pages show the pictures of the set, each by its name in the media catalog, and no other', () => {
  assert.deepEqual([...new Set(picturesShown())].sort(), set.map((file) => `asset:${nameOf(file)}`).sort());
});

test('every photo of the set is listed in photos.json, and no other', () => {
  const listed = readJson('photos.json').photos.map(({ file }) => `${PHOTOS}${file}`).sort();
  assert.deepEqual(set.filter((file) => !DRAWN.includes(file)), listed);
});

test('blocks and pages set no inline styles', () => {
  for (const file of codeFiles().filter((name) => name.endsWith('.js'))) {
    assert.doesNotMatch(read(file), /\.style\b|style=/, file);
  }
  for (const file of [...pageFiles, ...FRAGMENTS]) assert.doesNotMatch(read(`content/${file}`), /style=/, file);
});

test('"How this is made" shows the espresso line of the real menu, and so does the example of the block', () => {
  const line = /^- \*\*Espresso\*\* \*([^*]+)\* (.+)$/m.exec(read('content/menu.md'));
  const [written, price, about] = line;
  const inFile = `\`${written.replace(price, `\`**${price}**\``)}\``;
  const onMenu = `**Espresso** *${price}*\n\n${about}`;
  for (const file of ['content/how-this-is-made.md', 'components/cafe-menu-line/cafe-menu-line.example.md']) {
    assert.ok(read(file).includes(inFile), `${file}: the line of the file`);
    assert.ok(read(file).includes(onMenu), `${file}: the finished line`);
  }
});

test(`code lines have at most ${MAX_COLUMNS} columns`, () => {
  for (const file of codeFiles()) {
    read(file).split('\n').forEach((line, index) => {
      assert.ok(line.length <= MAX_COLUMNS, `${file}:${index + 1} has ${line.length} columns`);
    });
  }
});

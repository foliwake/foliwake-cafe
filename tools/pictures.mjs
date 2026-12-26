// The pictures of this site are in the media catalog of its server, not among the pages: a page names one as
// `asset:photos/bread`. The set in pictures/ is for a copy of this site, which has a catalog of its own.
//   npm run pictures         puts the set among the drafts, where `foliwake dev` shows it without a server
//   npm run pictures:send    sends the set to the media catalog of the site this folder is linked to
import { execFileSync } from 'node:child_process';
import { cpSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const SET = 'pictures';
const DRAFTS = '.foliwake/drafts';

/** The files of the set, as `photos/bread.jpg`. */
export function picturesOf(folder = SET) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
    .map((entry) => `${entry.parentPath}/${entry.name}`.slice(`${folder}/`.length))
    .sort();
}

/** The name a page uses: `photos/bread.jpg` is `asset:photos/bread`. */
export const nameOf = (file) => file.replace(/\.\w+$/, '');

function send(file) {
  const foliwake = process.env.FOLIWAKE ?? 'foliwake';
  execFileSync(foliwake, ['asset', 'add', `${SET}/${file}`, '--as', nameOf(file)], { stdio: 'inherit' });
}

function run(command) {
  if (command === 'send') return picturesOf().forEach(send);
  cpSync(SET, DRAFTS, { recursive: true });
  console.log(`${picturesOf().length} pictures are in ${DRAFTS}: foliwake dev shows them.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) run(process.argv[2]);

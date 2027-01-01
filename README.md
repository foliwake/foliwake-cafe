# Halfpenny Coffee

The site of a small café that does not exist, made of plain blocks and published with
[Foliwake](https://foliwake.org): **[cafe.showroom.foliwake.org](https://cafe.showroom.foliwake.org/)**. Switch on
"Show blocks" at the bottom of a page to see which block makes which part. It is one of the demos of the
[Foliwake showroom](https://showroom.foliwake.org).

## Copy this site

You need Node.js 22.22 or newer, Git and Docker.

```sh
npx degit foliwake/foliwake-cafe my-cafe      # or: git clone https://github.com/foliwake/foliwake-cafe my-cafe
cd my-cafe

npm install -g foliwake@0.22.0
npm run pictures                              # the pictures, for your computer only
foliwake dev --watch                          # http://127.0.0.1:3000/
```

`degit` copies the files without the history of this repository; `git clone` keeps it. A Foliwake server takes code
from commits, so after `degit` make a repository of your own: `git init`, `git add .`, `git commit`.

- [How Halfpenny Coffee is made](https://cafe.showroom.foliwake.org/how-this-is-made): the short version, for anyone.
- [HOW-IT-IS-MADE.md](HOW-IT-IS-MADE.md): the full guide: how to change the site, publish it, and take one step back.
- [AGENTS.md](AGENTS.md): the same steps as instructions an AI agent can check.

The live site has its pictures in the media catalog of its server. The same pictures are in `pictures/`, for your copy.
The photos come from Unsplash (Unsplash License); `photos.json` names each one.

Something does not work, or is hard to understand? Please
[open an issue](https://github.com/foliwake/foliwake-cafe/issues).

## Licences

- **Code:** Apache-2.0 ([LICENSE](LICENSE)).
- **Texts and the drawn map:** CC0 1.0 ([DATA-LICENSE](DATA-LICENSE)).
- **The font Figtree:** SIL Open Font License 1.1, beside the files in `templates/cafe/fonts/`.

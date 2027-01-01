// What the page makes of a price typed between two stars. Stars mark a price only when they touch it: nothing, or a
// space beside a star, leaves the stars in the text, as it does on the real menu.

const MARKED = /^\*([^\s*](?:[^*]*[^\s*])?)\*/;

/** The price, and what stays of the typed text as part of the line about the drink. */
export function readPrice(typed) {
  const text = `*${typed}*`;
  const [marked = '', price = ''] = MARKED.exec(text) ?? [];
  return { price, rest: text.slice(marked.length) };
}

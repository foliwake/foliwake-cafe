// The space between the price and the line about an item is the author's, not part of the line.

const TEXT_NODE = 3;

/** Trims the start of the first node and the end of the last, when they are text. Elements stay as they are. */
export function trimEdges(nodes) {
  const first = nodes.at(0);
  const last = nodes.at(-1);
  if (first?.nodeType === TEXT_NODE) first.textContent = first.textContent.trimStart();
  if (last?.nodeType === TEXT_NODE) last.textContent = last.textContent.trimEnd();
}

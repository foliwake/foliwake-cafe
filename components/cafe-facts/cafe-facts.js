// cafe-facts: a fact whose value is opening hours ("**Today** Mon–Fri 7:00–18:00, …") shows the status of now.
// The written hours stay in the text, hidden from sight: screen readers, copies and reader views still get them.
// Without JavaScript the hours stay as written.
import { defineBlock } from '@foliwake/block-kit';
import { readWeek } from '../cafe-hours/hours.js';
import { keepStatus } from '../cafe-hours/status.js';

/** The text of a fact after its name in bold. */
function valueOf(item) {
  const name = item.querySelector('strong');
  return name ? item.textContent.slice(name.textContent.length).trim() : '';
}

function span(className, text = '') {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = text;
  return element;
}

/** Shows a status line in place of the value, and keeps the written hours as text after it. */
function statusInPlace(item, week, ctx) {
  const name = item.querySelector('strong');
  const line = span('cafe-status');
  const written = span('cafe-written-hours', ` (${valueOf(item)})`);
  item.replaceChildren(name, ' ', line, written);
  return keepStatus(line, week, ctx);
}

export default defineBlock('cafe-facts', (fields, ctx) => {
  const items = [...ctx.field('facts').children];
  const withHours = items.map((item) => ({ item, week: readWeek([valueOf(item)]) })).filter(({ week }) => week);
  const stops = withHours.map(({ item, week }) => statusInPlace(item, week, ctx));
  return () => stops.forEach((stop) => stop());
});

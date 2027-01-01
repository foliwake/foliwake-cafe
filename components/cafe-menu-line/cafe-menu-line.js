// cafe-menu-line: the price in the line of the file becomes a field, and the finished line follows what is typed.
// Without JavaScript the two lines stand there as written.
import { defineBlock } from '@foliwake/block-kit';
import { readPrice } from './read-price.js';

const LONGEST = 12; // characters: enough for any price, and for trying something silly

function priceField(ctx, price) {
  const input = document.createElement('input');
  input.type = 'text';
  input.value = price;
  input.maxLength = LONGEST;
  input.spellcheck = false;
  ctx.attrs(input, { inputmode: 'decimal', autocomplete: 'off', 'aria-label': ctx.t('price') });
  return input;
}

function resetButton(ctx) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = ctx.t('reset');
  return button;
}

export default defineBlock('cafe-menu-line', (fields, ctx) => {
  const source = ctx.field('source');
  const menu = ctx.field('menu');
  const written = source.querySelector('strong');
  const price = menu.querySelector('em');
  if (!written || !price) return;

  const original = written.textContent;
  const about = menu.lastElementChild;
  const description = about.textContent;
  const input = priceField(ctx, original);
  const reset = resetButton(ctx);

  function update() {
    const line = readPrice(input.value);
    price.textContent = line.price;
    about.textContent = `${line.rest} ${description}`.trim();
  }

  written.replaceWith(input);
  source.after(reset);
  menu.setAttribute('aria-live', 'polite');
  ctx.on(input, 'input', update);
  ctx.on(source, 'click', () => input.focus());
  ctx.on(reset, 'click', () => {
    input.value = original;
    update();
    input.focus();
  });
});

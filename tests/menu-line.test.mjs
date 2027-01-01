import assert from 'node:assert/strict';
import { test } from 'node:test';

import { readPrice } from '../components/cafe-menu-line/read-price.js';

test('what is typed between the stars is the price, a number or not', () => {
  assert.deepEqual(readPrice('3.00'), { price: '3.00', rest: '' });
  assert.deepEqual(readPrice('ask us'), { price: 'ask us', rest: '' });
});

test('stars that do not touch a price stay in the text', () => {
  assert.deepEqual(readPrice(''), { price: '', rest: '**' });
  assert.deepEqual(readPrice(' 3.00'), { price: '', rest: '* 3.00*' });
  assert.deepEqual(readPrice('3.00 '), { price: '', rest: '*3.00 *' });
});

test('a star in the middle ends the price', () => {
  assert.deepEqual(readPrice('3*00'), { price: '3', rest: '00*' });
});

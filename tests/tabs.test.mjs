// The line about a menu item keeps what the author wrote in it: links, code and pictures, not only its text.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { trimEdges } from '../components/cafe-tabs/trim-edges.js';

const text = (value) => ({ nodeType: 3, textContent: value });
const element = (name) => ({ nodeType: 1, textContent: name });

test('only the space at the two ends of the line goes, and elements stay', () => {
  const link = element('our beans');
  const nodes = [text('  Made with '), link, text(' from Guji.  ')];
  trimEdges(nodes);
  assert.deepEqual(nodes.map((node) => node.textContent), ['Made with ', 'our beans', ' from Guji.']);
  assert.equal(nodes[1], link);
});

test('a line that starts or ends with an element keeps it unchanged', () => {
  const code = element(' oat ');
  const nodes = [code, text(' milk ')];
  trimEdges(nodes);
  assert.deepEqual(nodes.map((node) => node.textContent), [' oat ', ' milk']);
});

test('an empty line gives no error', () => {
  assert.doesNotThrow(() => trimEdges([]));
});

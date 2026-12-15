import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_TAGLINES } from '../src/core/index.ts';
import { defineEsconetElements, EsconetTaglineElement } from '../src/elements/index.ts';

test('defineEsconetElements is a safe no-op without a DOM and the classes are exported', () => {
  assert.doesNotThrow(() => defineEsconetElements());
  assert.equal(typeof EsconetTaglineElement, 'function');
  assert.equal(typeof DEFAULT_TAGLINES.primary, 'string');
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSendKey } from './sendKey.ts';

const ENTER = { key: 'Enter', shiftKey: false, isComposing: false, keyCode: 13 };

test('Enter sends the question, and Shift and Enter add a line', () => {
  assert.equal(isSendKey(ENTER), true);
  assert.equal(isSendKey({ ...ENTER, shiftKey: true }), false);
  assert.equal(isSendKey({ ...ENTER, key: 'a', keyCode: 65 }), false);
});

test('the Enter that confirms a composition sends nothing', () => {
  // Chrome and Firefox: the press comes while the composition runs.
  assert.equal(isSendKey({ ...ENTER, isComposing: true, keyCode: 229 }), false);
  // Safari: the composition has ended by then, and only the key code names the input method.
  assert.equal(isSendKey({ ...ENTER, keyCode: 229 }), false);
});

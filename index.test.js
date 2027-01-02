const test = require('node:test');
const assert = require('node:assert');
const { greet, isValidName, farewell } = require('./index');

test('greet returns a greeting', () => {
  assert.strictEqual(greet('Sam'), 'Hello, Sam!');
});

test('validates names', () => {
  assert.strictEqual(isValidName('   '), false);
  assert.strictEqual(isValidName(123), false);
  assert.strictEqual(isValidName('Sam'), true);
  assert.strictEqual(isValidName(''), false);
});

test('farewell returns a goodbye message', () => {
  assert.strictEqual(farewell('Sam'), 'Goodbye, Sam!');
});
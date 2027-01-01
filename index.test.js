const test = require('node:test');
const assert = require('node:assert');

const { greet, isValidName } = require('./index');

test('greet returns a greeting', () => {
    assert.strictEqual(greet('Sam'), 'Hello, Sam!');
});

// Valid name tests
test('isValidName returns true for valid names', () => {
    assert.strictEqual(isValidName('Sam'), true);
    assert.strictEqual(isValidName('John Doe'), true);
    assert.strictEqual(isValidName('Alice'), true);
});

// Invalid name tests
test('isValidName returns false for invalid names', () => {
    assert.strictEqual(isValidName(''), false);
    assert.strictEqual(isValidName('   '), false);
    assert.strictEqual(isValidName('John123'), false);
    assert.strictEqual(isValidName('John@Doe'), false);
    assert.strictEqual(isValidName(123), false);
    assert.strictEqual(isValidName(null), false);
});
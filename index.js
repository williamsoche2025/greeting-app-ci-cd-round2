function greet(name) {
  return `Hello, ${name}!`;
}

function isValidName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

function farewell(name) {
  return `Goodbye, ${name}!`;
}

module.exports = { greet, isValidName, farewell };
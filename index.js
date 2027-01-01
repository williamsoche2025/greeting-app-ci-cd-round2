function greet(name) {
    return `Hello, ${name}!`;
}

function isValidName(name) {
    if (typeof name !== 'string') {
        return false;
    }

    return /^[a-zA-Z ]+$/.test(name.trim()) && name.trim().length > 0;
}

module.exports = { greet, isValidName };
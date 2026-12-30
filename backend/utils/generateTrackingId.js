const { nanoid } = require('nanoid')

// Short, URL-safe, unguessable ID — e.g. "V8x2QpLk". 8 characters from
// nanoid's default alphabet gives well over 10^14 possible values, which is
// more than enough to make guessing a valid ID impractical.
module.exports = () => nanoid(8)

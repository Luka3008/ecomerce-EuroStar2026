const bcrypt = require('bcryptjs');

const users = [
  { id: 1, username: 'alice', password: bcrypt.hashSync('password1', 8) },
  { id: 2, username: 'bob', password: bcrypt.hashSync('password2', 8) },
  { id: 3, username: 'carol', password: bcrypt.hashSync('password3', 8) }
];

const products = [
  { id: 1, name: 'T-shirt', price: 19.99 },
  { id: 2, name: 'Mug', price: 9.5 },
  { id: 3, name: 'Sticker Pack', price: 4.0 }
];

module.exports = { users, products };

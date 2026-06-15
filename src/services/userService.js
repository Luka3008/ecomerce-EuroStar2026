const { users } = require('../models/data');
const bcrypt = require('bcryptjs');

let nextId = users.length + 1;

exports.findByUsername = async (username) => users.find(u => u.username === username);

exports.createUser = async ({ username, password }) => {
  if (users.find(u => u.username === username)) throw new Error('username already exists');
  const hashed = bcrypt.hashSync(password, 8);
  const user = { id: nextId++, username, password: hashed };
  users.push(user);
  return { id: user.id, username: user.username };
};

exports.getById = async (id) => users.find(u => u.id === id);

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { users } = require('../models/data');

const SECRET = process.env.JWT_SECRET || 'change_this_secret';

exports.authenticate = async (username, password) => {
  const user = users.find(u => u.username === username);
  if (!user) throw new Error('invalid credentials');
  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) throw new Error('invalid credentials');
  const token = jwt.sign({ sub: user.id, username: user.username }, SECRET, { expiresIn: '2h' });
  return token;
};

exports.verify = (token) => {
  return jwt.verify(token, SECRET);
};

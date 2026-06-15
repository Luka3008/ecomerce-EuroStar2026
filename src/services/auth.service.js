const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const userModel = require('../models/user.model');
const { JWT_SECRET } = require('../middleware/auth.middleware');

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const register = ({ email, password, name }) => {
  if (!email || !password || !name) {
    throw createError('Email, password, and name are required.', 400);
  }

  if (userModel.findByEmail(email)) {
    throw createError('Email is already registered.', 409);
  }

  const user = userModel.create({ email, password, name });
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });

  return {
    user: userModel.toPublic(user),
    token,
  };
};

const login = ({ email, password }) => {
  if (!email || !password) {
    throw createError('Email and password are required.', 400);
  }

  const user = userModel.findByEmail(email);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    throw createError('Invalid email or password.', 401);
  }

  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });

  return {
    user: userModel.toPublic(user),
    token,
  };
};

module.exports = { register, login };

const authService = require('../services/auth.service');

const register = (req, res, next) => {
  try {
    const result = authService.register(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const login = (req, res, next) => {
  try {
    const result = authService.login(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };

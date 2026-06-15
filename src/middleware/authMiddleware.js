const authService = require('../services/authService');

module.exports = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'missing token' });
  const token = auth.slice(7);
  try {
    const payload = authService.verify(token);
    req.user = { id: payload.sub, username: payload.username };
    next();
  } catch (err) {
    res.status(401).json({ message: 'invalid token' });
  }
};

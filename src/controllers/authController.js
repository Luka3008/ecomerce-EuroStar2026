const authService = require('../services/authService');
const userService = require('../services/userService');

exports.register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  try {
    const user = await userService.createUser({ username, password });
    res.status(201).json({ id: user.id, username: user.username });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  try {
    const token = await authService.authenticate(username, password);
    res.json({ token });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

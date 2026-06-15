const checkoutService = require('../services/checkoutService');

exports.checkout = async (req, res) => {
  const user = req.user;
  const { items, paymentMethod } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'items required' });
  try {
    const receipt = await checkoutService.processCheckout(user, items, paymentMethod);
    res.json(receipt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

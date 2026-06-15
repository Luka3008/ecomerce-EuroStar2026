const checkoutService = require('../services/checkout.service');

const checkout = (req, res, next) => {
  try {
    const { productIds, paymentMethod } = req.body;
    const result = checkoutService.checkout({
      userId: req.user.id,
      productIds,
      paymentMethod,
    });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

module.exports = { checkout };

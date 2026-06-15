const productModel = require('../models/product.model');

const VALID_PAYMENT_METHODS = ['cash', 'credit_card'];
const CASH_DISCOUNT_RATE = 0.1;

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const roundCurrency = (amount) => Math.round(amount * 100) / 100;

const checkout = ({ userId, productIds, paymentMethod }) => {
  if (!Array.isArray(productIds) || productIds.length === 0) {
    throw createError('At least one product ID is required.', 400);
  }

  if (!paymentMethod) {
    throw createError('Payment method is required.', 400);
  }

  if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
    throw createError('Payment method must be "cash" or "credit_card".', 400);
  }

  const uniqueIds = [...new Set(productIds.map(Number))];
  const products = productModel.findByIds(uniqueIds);

  if (products.length !== uniqueIds.length) {
    throw createError('One or more products were not found.', 404);
  }

  const subtotal = roundCurrency(
    products.reduce((sum, product) => sum + product.price, 0)
  );

  const discount =
    paymentMethod === 'cash' ? roundCurrency(subtotal * CASH_DISCOUNT_RATE) : 0;

  const total = roundCurrency(subtotal - discount);

  return {
    orderId: Date.now(),
    userId,
    items: products.map(({ id, name, price }) => ({ id, name, price })),
    paymentMethod,
    subtotal,
    discount,
    discountRate: paymentMethod === 'cash' ? CASH_DISCOUNT_RATE : 0,
    total,
  };
};

module.exports = { checkout };

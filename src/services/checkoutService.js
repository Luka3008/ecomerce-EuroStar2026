const productService = require('./productService');

const ALLOWED_METHODS = ['cash', 'credit_card'];

exports.processCheckout = async (user, items, paymentMethod) => {
  if (!ALLOWED_METHODS.includes(paymentMethod)) throw new Error('paymentMethod must be cash or credit_card');
  let total = 0;
  const lineItems = [];
  for (const it of items) {
    const product = await productService.getById(it.productId);
    if (!product) throw new Error(`product ${it.productId} not found`);
    const qty = Number(it.quantity) || 1;
    const lineTotal = product.price * qty;
    total += lineTotal;
    lineItems.push({ productId: product.id, name: product.name, qty, unitPrice: product.price, lineTotal });
  }
  let discount = 0;
  if (paymentMethod === 'cash') {
    discount = +(total * 0.1).toFixed(2);
  }
  const payable = +(total - discount).toFixed(2);
  return { userId: user.id, items: lineItems, total: +total.toFixed(2), discount, payable, paymentMethod };
};

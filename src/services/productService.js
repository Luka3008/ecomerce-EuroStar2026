const { products } = require('../models/data');

exports.getById = async (id) => products.find(p => p.id === id);
exports.list = async () => products.slice();

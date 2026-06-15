const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'Noise-cancelling over-ear headphones with 30h battery life.',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    description: 'Fitness tracking smart watch with heart rate monitor.',
  },
  {
    id: 3,
    name: 'USB-C Hub',
    price: 49.99,
    description: '7-in-1 USB-C hub with HDMI, SD card reader, and USB 3.0 ports.',
  },
];

const findById = (id) => products.find((product) => product.id === id);

const findByIds = (ids) => products.filter((product) => ids.includes(product.id));

module.exports = {
  findById,
  findByIds,
  getAll: () => [...products],
};

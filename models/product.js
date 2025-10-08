const { v4: uuidv4 } = require('uuid');

let products = [
  {
    id: '1',
    name: 'Laptop',
    description: 'High-performance laptop with 16GB RAM',
    price: 1200,
    category: 'electronics',
    inStock: true
  },
  {
    id: '2',
    name: 'Smartphone',
    description: 'Latest model with 128GB storage',
    price: 800,
    category: 'electronics',
    inStock: true
  },
  {
    id: '3',
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with timer',
    price: 50,
    category: 'kitchen',
    inStock: false
  }
];

const getAll = (query = {}) => {
  let filtered = products;

  if (query.category) {
    filtered = filtered.filter(p => p.category === query.category);
  }

  if (query.search) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(query.search.toLowerCase()));
  }

  // pagination
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginated = filtered.slice(start, end);

  return {
    products: paginated,
    total: filtered.length,
    page,
    limit
  };
};

const getById = (id) => {
  return products.find(p => p.id === id);
};

const create = (productData) => {
  const newProduct = {
    id: uuidv4(),
    ...productData
  };
  products.push(newProduct);
  return newProduct;
};

const update = (id, updateData) => {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;
  products[index] = { ...products[index], ...updateData };
  return products[index];
};

const deleteProduct = (id) => {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
};

const getStats = () => {
  const stats = {};
  products.forEach(p => {
    stats[p.category] = (stats[p.category] || 0) + 1;
  });
  return stats;
};

module.exports = { getAll, getById, create, update, deleteProduct, getStats };

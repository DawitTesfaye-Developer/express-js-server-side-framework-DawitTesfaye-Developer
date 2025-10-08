const { ValidationError } = require('../utils/error');

const validateProduct = (req, res, next) => {
  const { name, description, price, category, inStock } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    throw new ValidationError('Name is required and must be a non-empty string');
  }

  if (description && typeof description !== 'string') {
    throw new ValidationError('Description must be a string');
  }

  if (!price || typeof price !== 'number' || price <= 0) {
    throw new ValidationError('Price is required and must be a positive number');
  }

  if (!category || typeof category !== 'string' || category.trim() === '') {
    throw new ValidationError('Category is required and must be a non-empty string');
  }

  if (typeof inStock !== 'boolean') {
    throw new ValidationError('InStock is required and must be a boolean');
  }

  next();
};

module.exports = validateProduct;

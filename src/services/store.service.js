const { Op } = require('sequelize');
const Store = require('../models/store');

class StoreService {
  // Create a new store item
  async create(data) {
    return await Store.create({
      name: data.name,
      price: data.price,
      stock: data.stock,
    });
  }

  // Get all store items (with search & filter)
  async findAll(query = {}) {
    const where = {};

    // Search by name
    if (query.search) {
      where.name = { [Op.iLike]: `%${query.search}%` };
    }

    // Filter by price range
    if (query.minPrice || query.maxPrice) {
      where.price = {};
      if (query.minPrice) {
        where.price[Op.gte] = query.minPrice;
      }
      if (query.maxPrice) {
        where.price[Op.lte] = query.maxPrice;
      }
    }

    // Filter by stock
    if (query.inStock !== undefined) {
      where.stock = query.inStock === 'true' ? { [Op.gt]: 0 } : 0;
    }

    return await Store.findAll({ where });
  }

  // Get single store item
  async findById(id) {
    return await Store.findByPk(id);
  }

  // Update a store item
  async update(id, data) {
    const store = await Store.findByPk(id);
    if (!store) return null;
    return await store.update(data);
  }

  // Delete a store item
  async delete(id) {
    const store = await Store.findByPk(id);
    if (!store) return null;
    await store.destroy();
    return true;
  }
}

module.exports = new StoreService();

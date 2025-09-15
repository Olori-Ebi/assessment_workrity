const Joi = require('joi');

const createStore = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  price: Joi.number().precision(2).required(),
  stock: Joi.number().integer().min(0).required(),
});

// ensure at least one field is provided
const updateStore = Joi.object({
  name: Joi.string().min(2).max(100),
  price: Joi.number().precision(2),
  stock: Joi.number().integer().min(0),
}).min(1);

module.exports = {
  createStore,
  updateStore,
};

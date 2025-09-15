const Joi = require('joi');
const ApiError = require('../utils/ApiError');

/**
 * Validation middleware factory
 * @param {Joi.Schema} schema - Joi schema to validate against
 * @param {'body'|'query'|'params'} property - request property to validate
 */
const validate = (schema, property = 'body') => {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return next(
        new ApiError(400, error.details.map((d) => d.message).join(', '))
      );
    }

    req.body = value;
    next();
  };
};

module.exports = validate;

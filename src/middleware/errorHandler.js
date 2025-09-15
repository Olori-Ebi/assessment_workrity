const ApiResponse = require('../utils/ApiResponse');

module.exports = (err, req, res, _next) => {
  console.error(err);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json(new ApiResponse(false, message, null, statusCode));
};

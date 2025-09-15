const express = require('express');
const errorHandler = require('./src/middleware/errorHandler');
const storeRoutes = require('./src/routes/store.route');
const ApiError = require('./src/utils/ApiError');
const ApiResponse = require('./src/utils/ApiResponse');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');

const app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/ping', (_req, res) => {
  return res.json(ApiResponse.success('Ping successful'));
});

app.use('/stores', storeRoutes);

app.use((req, _res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

app.use(errorHandler);

module.exports = app;

const StoreService = require('../services/store.service');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

class StoreController {
  async create(req, res, next) {
    try {
      const store = await StoreService.create(req.body);
      res
        .status(201)
        .json(ApiResponse.success('Store created successfully', store));
    } catch (err) {
      next(new ApiError(400, err.message));
    }
  }

  async findAll(req, res, next) {
    try {
      const stores = await StoreService.findAll(req.query);
      res.json(ApiResponse.success('Stores retrieved successfully', stores));
    } catch (err) {
      next(new ApiError(500, err.message));
    }
  }

  async findById(req, res, next) {
    try {
      const store = await StoreService.findById(req.params.id);
      if (!store) {
        return next(new ApiError(404, 'Store not found'));
      }
      res.json(ApiResponse.success('Store retrieved successfully', store));
    } catch (err) {
      next(new ApiError(500, err.message));
    }
  }

  async update(req, res, next) {
    try {
      const store = await StoreService.update(req.params.id, req.body);
      if (!store) {
        return next(new ApiError(404, 'Store not found'));
      }
      res.json(ApiResponse.success('Store updated successfully', store));
    } catch (err) {
      next(new ApiError(400, err.message));
    }
  }

  async delete(req, res, next) {
    try {
      const success = await StoreService.delete(req.params.id);
      if (!success) {
        return next(new ApiError(404, 'Store not found'));
      }
      res.json(ApiResponse.success('Store deleted successfully'));
    } catch (err) {
      next(new ApiError(500, err.message));
    }
  }
}

module.exports = new StoreController();

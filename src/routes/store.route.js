const express = require('express');
const StoreController = require('../controllers/store.controller');
const validate = require('../middleware/validate');
const { createStore, updateStore } = require('../validation/store.validation');
const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Store:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - stock
 *       properties:
 *         name:
 *           type: string
 *           example: Laptop
 *         price:
 *           type: number
 *           example: 1200.50
 *         stock:
 *           type: integer
 *           example: 5
 */

/**
 * @swagger
 * /stores:
 *   post:
 *     summary: Create a new store item
 *     tags: [Stores]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Store'
 *     responses:
 *       201:
 *         description: Store created successfully
 *   get:
 *     summary: Get all store items
 *     tags: [Stores]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Minimum price
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Maximum price
 *       - in: query
 *         name: inStock
 *         schema:
 *           type: boolean
 *         description: Filter by stock availability
 *     responses:
 *       200:
 *         description: List of store items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Store'
 */

/**
 * @swagger
 * /stores/{id}:
 *   get:
 *     summary: Get a store item by ID
 *     tags: [Stores]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Store ID
 *     responses:
 *       200:
 *         description: Store found
 *   put:
 *     summary: Update a store item
 *     tags: [Stores]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Store ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Store'
 *     responses:
 *       200:
 *         description: Store updated
 *   delete:
 *     summary: Delete a store item
 *     tags: [Stores]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Store ID
 *     responses:
 *       200:
 *         description: Store deleted
 */

router.post('/', validate(createStore), (req, res, next) => StoreController.create(req, res, next));
router.get('/', (req, res, next) => StoreController.findAll(req, res, next));
router.get('/:id', (req, res, next) => StoreController.findById(req, res, next));
router.put('/:id', validate(updateStore), (req, res, next) => StoreController.update(req, res, next));
router.delete('/:id', (req, res, next) => StoreController.delete(req, res, next));

module.exports = router;
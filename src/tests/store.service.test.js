const { Op } = require('sequelize');
const Store = require('../models/store');
const StoreService = require('../services/store.service');

// Mock the Store model
jest.mock('../models/store');

describe('StoreService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('create() → should create a store', async () => {
        const fakeStore = { id: '123', name: 'Unit Test Store', price: 9.99, stock: 3 };

        Store.create.mockResolvedValue(fakeStore);

        const result = await StoreService.create({ name: 'Unit Test Store', price: 9.99, stock: 3 });

        expect(Store.create).toHaveBeenCalledWith({
            name: 'Unit Test Store',
            price: 9.99,
            stock: 3,
        });
        expect(result).toEqual(fakeStore);
    });

    test('findAll() → should filter by name and price range', async () => {
        const fakeStores = [{ id: 1, name: 'Test Item', price: 10, stock: 5 }];
        Store.findAll.mockResolvedValue(fakeStores);

        const result = await StoreService.findAll({
            search: 'Test',
            minPrice: 5,
            maxPrice: 25,
        });

        expect(Store.findAll).toHaveBeenCalledWith({
            where: expect.objectContaining({
                name: { [Op.iLike]: '%Test%' },
                price: {
                    [Op.gte]: 5,
                    [Op.lte]: 25,
                },
            }),
        });

        expect(result).toEqual(fakeStores);
    });

    test('findById() → should return a store', async () => {
        const fakeStore = { id: 'abc', name: 'Mock Store' };
        Store.findByPk.mockResolvedValue(fakeStore);

        const result = await StoreService.findById('abc');

        expect(Store.findByPk).toHaveBeenCalledWith('abc');
        expect(result).toEqual(fakeStore);
    });

    test('update() → should update a store if found', async () => {
        const fakeStore = {
            id: 'u1',
            name: 'Old Store',
            update: jest.fn().mockResolvedValue({ id: 'u1', name: 'Updated Store' }),
        };
        Store.findByPk.mockResolvedValue(fakeStore);

        const result = await StoreService.update('u1', { name: 'Updated Store' });

        expect(Store.findByPk).toHaveBeenCalledWith('u1');
        expect(fakeStore.update).toHaveBeenCalledWith({ name: 'Updated Store' });
        expect(result).toEqual({ id: 'u1', name: 'Updated Store' });
    });

    test('update() → should return null if store not found', async () => {
        Store.findByPk.mockResolvedValue(null);

        const result = await StoreService.update('missing', { name: 'Nope' });

        expect(result).toBeNull();
    });

    test('delete() → should delete store if found', async () => {
        const fakeStore = { id: 'd1', destroy: jest.fn().mockResolvedValue(true) };
        Store.findByPk.mockResolvedValue(fakeStore);

        const result = await StoreService.delete('d1');

        expect(Store.findByPk).toHaveBeenCalledWith('d1');
        expect(fakeStore.destroy).toHaveBeenCalled();
        expect(result).toBe(true);
    });

    test('delete() → should return null if store not found', async () => {
        Store.findByPk.mockResolvedValue(null);

        const result = await StoreService.delete('missing');

        expect(result).toBeNull();
    });

});

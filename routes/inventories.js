var express = require('express');
var router = express.Router();
let inventoryController = require('../controllers/inventories');

// GET all inventories
router.get('/', async function (req, res, next) {
    try {
        let data = await inventoryController.GetAllInventory();
        res.send(data);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// GET inventory by ID
router.get('/:id', async function (req, res, next) {
    try {
        let id = req.params.id;
        let result = await inventoryController.GetInventoryById(id);
        if (result) {
            res.send(result);
        } else {
            res.status(404).send("Inventory not found");
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// POST add stock
router.post('/add-stock', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || quantity == null || quantity <= 0) {
            return res.status(400).send("product và quantity (>0) là bắt buộc");
        }
        let result = await inventoryController.AddStock(product, quantity);
        if (!result) {
            return res.status(404).send("Inventory không tồn tại cho product này");
        }
        res.send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// POST remove stock
router.post('/remove-stock', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || quantity == null || quantity <= 0) {
            return res.status(400).send("product và quantity (>0) là bắt buộc");
        }
        let result = await inventoryController.RemoveStock(product, quantity);
        if (!result) {
            return res.status(404).send("Inventory không tồn tại cho product này");
        }
        res.send(result);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// POST reservation
router.post('/reservation', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || quantity == null || quantity <= 0) {
            return res.status(400).send("product và quantity (>0) là bắt buộc");
        }
        let result = await inventoryController.Reservation(product, quantity);
        if (!result) {
            return res.status(404).send("Inventory không tồn tại cho product này");
        }
        res.send(result);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// POST sold
router.post('/sold', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || quantity == null || quantity <= 0) {
            return res.status(400).send("product và quantity (>0) là bắt buộc");
        }
        let result = await inventoryController.Sold(product, quantity);
        if (!result) {
            return res.status(404).send("Inventory không tồn tại cho product này");
        }
        res.send(result);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

module.exports = router;

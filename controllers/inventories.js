let inventoryModel = require("../schemas/inventories");
module.exports = {
    CreateInventory: async function (productId) {
        let newItem = new inventoryModel({
            product: productId,
            stock: 0,
            reserved: 0,
            soldCount: 0
        });
        await newItem.save();
        return newItem;
    },
    GetAllInventory: async function () {
        let inventories = await inventoryModel
            .find()
            .populate('product');
        return inventories;
    },
    GetInventoryById: async function (id) {
        let inventory = await inventoryModel
            .findById(id)
            .populate('product');
        return inventory;
    },
    GetInventoryByProduct: async function (productId) {
        let inventory = await inventoryModel
            .findOne({ product: productId })
            .populate('product');
        return inventory;
    },
    AddStock: async function (productId, quantity) {
        let inventory = await inventoryModel.findOneAndUpdate(
            { product: productId },
            { $inc: { stock: quantity } },
            { new: true }
        ).populate('product');
        return inventory;
    },
    RemoveStock: async function (productId, quantity) {
        let inventory = await inventoryModel.findOne({ product: productId });
        if (!inventory) return null;
        if (inventory.stock < quantity) {
            throw new Error("Stock không đủ để trừ");
        }
        inventory.stock -= quantity;
        await inventory.save();
        return await inventoryModel.findById(inventory._id).populate('product');
    },
    Reservation: async function (productId, quantity) {
        let inventory = await inventoryModel.findOne({ product: productId });
        if (!inventory) return null;
        if (inventory.stock < quantity) {
            throw new Error("Stock không đủ để đặt trước");
        }
        inventory.stock -= quantity;
        inventory.reserved += quantity;
        await inventory.save();
        return await inventoryModel.findById(inventory._id).populate('product');
    },
    Sold: async function (productId, quantity) {
        let inventory = await inventoryModel.findOne({ product: productId });
        if (!inventory) return null;
        if (inventory.reserved < quantity) {
            throw new Error("Reserved không đủ để bán");
        }
        inventory.reserved -= quantity;
        inventory.soldCount += quantity;
        await inventory.save();
        return await inventoryModel.findById(inventory._id).populate('product');
    }
}

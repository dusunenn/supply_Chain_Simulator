"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inventoryController = void 0;
const inventoryService_1 = require("../services/inventoryService");
const zod_1 = require("zod");
const upsertInventorySchema = zod_1.z.object({
    nodeId: zod_1.z.string().min(1),
    productId: zod_1.z.string().min(1),
    quantity: zod_1.z.number().min(0),
});
const transferInventorySchema = zod_1.z.object({
    sourceNodeId: zod_1.z.string().min(1),
    targetNodeId: zod_1.z.string().min(1),
    productId: zod_1.z.string().min(1),
    quantity: zod_1.z.number().positive(),
});
const adjustInventorySchema = zod_1.z.object({
    nodeId: zod_1.z.string().min(1),
    productId: zod_1.z.string().min(1),
    delta: zod_1.z.number(),
});
exports.inventoryController = {
    async getAll(req, res) {
        try {
            const inventory = await inventoryService_1.inventoryService.getAll();
            res.json(inventory);
        }
        catch (error) {
            console.error('Error fetching inventory:', error);
            res.status(500).json({ error: 'Failed to fetch inventory' });
        }
    },
    async getByNode(req, res) {
        try {
            const { nodeId } = req.params;
            const inventory = await inventoryService_1.inventoryService.getByNode(nodeId);
            res.json(inventory);
        }
        catch (error) {
            console.error('Error fetching inventory by node:', error);
            res.status(500).json({ error: 'Failed to fetch inventory' });
        }
    },
    async getByProduct(req, res) {
        try {
            const { productId } = req.params;
            const inventory = await inventoryService_1.inventoryService.getByProduct(productId);
            res.json(inventory);
        }
        catch (error) {
            console.error('Error fetching inventory by product:', error);
            res.status(500).json({ error: 'Failed to fetch inventory' });
        }
    },
    async upsert(req, res) {
        try {
            const data = upsertInventorySchema.parse(req.body);
            const inventory = await inventoryService_1.inventoryService.upsert(data);
            res.json(inventory);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error upserting inventory:', error);
            res.status(500).json({ error: 'Failed to update inventory' });
        }
    },
    async adjust(req, res) {
        try {
            const data = adjustInventorySchema.parse(req.body);
            const inventory = await inventoryService_1.inventoryService.adjustQuantity(data.nodeId, data.productId, data.delta);
            res.json(inventory);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            if (error instanceof Error && error.message.includes('Insufficient')) {
                return res.status(400).json({ error: error.message });
            }
            console.error('Error adjusting inventory:', error);
            res.status(500).json({ error: 'Failed to adjust inventory' });
        }
    },
    async transfer(req, res) {
        try {
            const data = transferInventorySchema.parse(req.body);
            const result = await inventoryService_1.inventoryService.transfer(data);
            res.json(result);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            if (error instanceof Error && error.message.includes('Insufficient')) {
                return res.status(400).json({ error: error.message });
            }
            console.error('Error transferring inventory:', error);
            res.status(500).json({ error: 'Failed to transfer inventory' });
        }
    },
    async delete(req, res) {
        try {
            const { id } = req.params;
            await inventoryService_1.inventoryService.delete(id);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error deleting inventory:', error);
            res.status(500).json({ error: 'Failed to delete inventory' });
        }
    },
    async getLowStock(req, res) {
        try {
            const threshold = req.query.threshold
                ? parseInt(req.query.threshold)
                : 10;
            const lowStock = await inventoryService_1.inventoryService.getLowStock(threshold);
            res.json(lowStock);
        }
        catch (error) {
            console.error('Error fetching low stock:', error);
            res.status(500).json({ error: 'Failed to fetch low stock' });
        }
    },
};
//# sourceMappingURL=inventoryController.js.map
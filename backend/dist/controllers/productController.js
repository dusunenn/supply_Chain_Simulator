"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productController = void 0;
const productService_1 = require("../services/productService");
const zod_1 = require("zod");
const createProductSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    sku: zod_1.z.string().min(1),
    unit: zod_1.z.string().optional(),
});
const updateProductSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).optional(),
    sku: zod_1.z.string().min(1).optional(),
    unit: zod_1.z.string().optional(),
});
const createBomItemSchema = zod_1.z.object({
    parentProductId: zod_1.z.string().min(1),
    childProductId: zod_1.z.string().min(1),
    quantity: zod_1.z.number().positive(),
});
exports.productController = {
    async getAll(req, res) {
        try {
            const products = await productService_1.productService.getAll();
            res.json(products);
        }
        catch (error) {
            console.error('Error fetching products:', error);
            res.status(500).json({ error: 'Failed to fetch products' });
        }
    },
    async getById(req, res) {
        try {
            const { id } = req.params;
            const product = await productService_1.productService.getById(id);
            if (!product) {
                return res.status(404).json({ error: 'Product not found' });
            }
            res.json(product);
        }
        catch (error) {
            console.error('Error fetching product:', error);
            res.status(500).json({ error: 'Failed to fetch product' });
        }
    },
    async create(req, res) {
        try {
            const data = createProductSchema.parse(req.body);
            const product = await productService_1.productService.create(data);
            res.status(201).json(product);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error creating product:', error);
            res.status(500).json({ error: 'Failed to create product' });
        }
    },
    async update(req, res) {
        try {
            const { id } = req.params;
            const data = updateProductSchema.parse(req.body);
            const product = await productService_1.productService.update(id, data);
            res.json(product);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error updating product:', error);
            res.status(500).json({ error: 'Failed to update product' });
        }
    },
    async delete(req, res) {
        try {
            const { id } = req.params;
            await productService_1.productService.delete(id);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error deleting product:', error);
            res.status(500).json({ error: 'Failed to delete product' });
        }
    },
    async getProductTree(req, res) {
        try {
            const { id } = req.params;
            const tree = await productService_1.productService.getProductTree(id);
            res.json(tree);
        }
        catch (error) {
            console.error('Error fetching product tree:', error);
            res.status(500).json({ error: 'Failed to fetch product tree' });
        }
    },
    async addBomItem(req, res) {
        try {
            const data = createBomItemSchema.parse(req.body);
            const bomItem = await productService_1.productService.addBomItem(data);
            res.status(201).json(bomItem);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error adding BOM item:', error);
            res.status(500).json({ error: 'Failed to add BOM item' });
        }
    },
    async updateBomItem(req, res) {
        try {
            const { id } = req.params;
            const { quantity } = zod_1.z.object({ quantity: zod_1.z.number().positive() }).parse(req.body);
            const bomItem = await productService_1.productService.updateBomItem(id, quantity);
            res.json(bomItem);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error updating BOM item:', error);
            res.status(500).json({ error: 'Failed to update BOM item' });
        }
    },
    async deleteBomItem(req, res) {
        try {
            const { id } = req.params;
            await productService_1.productService.deleteBomItem(id);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error deleting BOM item:', error);
            res.status(500).json({ error: 'Failed to delete BOM item' });
        }
    },
    async getBomItems(req, res) {
        try {
            const { id } = req.params;
            const bomItems = await productService_1.productService.getBomItems(id);
            res.json(bomItems);
        }
        catch (error) {
            console.error('Error fetching BOM items:', error);
            res.status(500).json({ error: 'Failed to fetch BOM items' });
        }
    },
};
//# sourceMappingURL=productController.js.map
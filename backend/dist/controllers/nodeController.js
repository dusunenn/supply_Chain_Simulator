"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nodeController = void 0;
const nodeService_1 = require("../services/nodeService");
const zod_1 = require("zod");
const createNodeSchema = zod_1.z.object({
    type: zod_1.z.enum(['SUPPLIER', 'WAREHOUSE', 'FACTORY', 'CUSTOMER']),
    name: zod_1.z.string().min(1),
    metadata: zod_1.z.any().optional(),
    positionX: zod_1.z.number().optional(),
    positionY: zod_1.z.number().optional(),
});
const updateNodeSchema = zod_1.z.object({
    type: zod_1.z.enum(['SUPPLIER', 'WAREHOUSE', 'FACTORY', 'CUSTOMER']).optional(),
    name: zod_1.z.string().min(1).optional(),
    metadata: zod_1.z.any().optional(),
    positionX: zod_1.z.number().optional(),
    positionY: zod_1.z.number().optional(),
});
exports.nodeController = {
    async getAll(req, res) {
        try {
            const nodes = await nodeService_1.nodeService.getAll();
            res.json(nodes);
        }
        catch (error) {
            console.error('Error fetching nodes:', error);
            res.status(500).json({ error: 'Failed to fetch nodes' });
        }
    },
    async getById(req, res) {
        try {
            const { id } = req.params;
            const node = await nodeService_1.nodeService.getById(id);
            if (!node) {
                return res.status(404).json({ error: 'Node not found' });
            }
            res.json(node);
        }
        catch (error) {
            console.error('Error fetching node:', error);
            res.status(500).json({ error: 'Failed to fetch node' });
        }
    },
    async create(req, res) {
        try {
            const data = createNodeSchema.parse(req.body);
            const node = await nodeService_1.nodeService.create({
                ...data,
                metadata: data.metadata,
            });
            res.status(201).json(node);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error creating node:', error);
            res.status(500).json({ error: 'Failed to create node' });
        }
    },
    async update(req, res) {
        try {
            const { id } = req.params;
            const data = updateNodeSchema.parse(req.body);
            const node = await nodeService_1.nodeService.update(id, {
                ...data,
                metadata: data.metadata,
            });
            res.json(node);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error updating node:', error);
            res.status(500).json({ error: 'Failed to update node' });
        }
    },
    async delete(req, res) {
        try {
            const { id } = req.params;
            await nodeService_1.nodeService.delete(id);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error deleting node:', error);
            res.status(500).json({ error: 'Failed to delete node' });
        }
    },
    async getByType(req, res) {
        try {
            const { type } = req.params;
            const validTypes = ['SUPPLIER', 'WAREHOUSE', 'FACTORY', 'CUSTOMER'];
            if (!validTypes.includes(type.toUpperCase())) {
                return res.status(400).json({ error: 'Invalid node type' });
            }
            const nodes = await nodeService_1.nodeService.getByType(type.toUpperCase());
            res.json(nodes);
        }
        catch (error) {
            console.error('Error fetching nodes by type:', error);
            res.status(500).json({ error: 'Failed to fetch nodes' });
        }
    },
};
//# sourceMappingURL=nodeController.js.map
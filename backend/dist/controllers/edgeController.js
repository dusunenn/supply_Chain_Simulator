"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.edgeController = void 0;
const edgeService_1 = require("../services/edgeService");
const zod_1 = require("zod");
const createEdgeSchema = zod_1.z.object({
    sourceId: zod_1.z.string().min(1),
    targetId: zod_1.z.string().min(1),
    transportType: zod_1.z.enum(['TRUCK', 'SHIP', 'AIR', 'RAIL']).optional(),
    leadTime: zod_1.z.number().positive().optional(),
});
const updateEdgeSchema = zod_1.z.object({
    transportType: zod_1.z.enum(['TRUCK', 'SHIP', 'AIR', 'RAIL']).optional(),
    leadTime: zod_1.z.number().positive().optional(),
});
exports.edgeController = {
    async getAll(req, res) {
        try {
            const edges = await edgeService_1.edgeService.getAll();
            res.json(edges);
        }
        catch (error) {
            console.error('Error fetching edges:', error);
            res.status(500).json({ error: 'Failed to fetch edges' });
        }
    },
    async getById(req, res) {
        try {
            const { id } = req.params;
            const edge = await edgeService_1.edgeService.getById(id);
            if (!edge) {
                return res.status(404).json({ error: 'Edge not found' });
            }
            res.json(edge);
        }
        catch (error) {
            console.error('Error fetching edge:', error);
            res.status(500).json({ error: 'Failed to fetch edge' });
        }
    },
    async create(req, res) {
        try {
            const data = createEdgeSchema.parse(req.body);
            const edge = await edgeService_1.edgeService.create(data);
            res.status(201).json(edge);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error creating edge:', error);
            res.status(500).json({ error: 'Failed to create edge' });
        }
    },
    async update(req, res) {
        try {
            const { id } = req.params;
            const data = updateEdgeSchema.parse(req.body);
            const edge = await edgeService_1.edgeService.update(id, data);
            res.json(edge);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error updating edge:', error);
            res.status(500).json({ error: 'Failed to update edge' });
        }
    },
    async delete(req, res) {
        try {
            const { id } = req.params;
            await edgeService_1.edgeService.delete(id);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error deleting edge:', error);
            res.status(500).json({ error: 'Failed to delete edge' });
        }
    },
    async getByNode(req, res) {
        try {
            const { nodeId } = req.params;
            const edges = await edgeService_1.edgeService.getByNodeId(nodeId);
            res.json(edges);
        }
        catch (error) {
            console.error('Error fetching edges by node:', error);
            res.status(500).json({ error: 'Failed to fetch edges' });
        }
    },
};
//# sourceMappingURL=edgeController.js.map
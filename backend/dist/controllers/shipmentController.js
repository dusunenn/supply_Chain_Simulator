"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shipmentController = void 0;
const shipmentService_1 = require("../services/shipmentService");
const zod_1 = require("zod");
const createShipmentSchema = zod_1.z.object({
    edgeId: zod_1.z.string().min(1),
    productId: zod_1.z.string().min(1),
    quantity: zod_1.z.number().positive(),
});
const updateStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(['PENDING', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED']),
});
exports.shipmentController = {
    async getAll(req, res) {
        try {
            const shipments = await shipmentService_1.shipmentService.getAll();
            res.json(shipments);
        }
        catch (error) {
            console.error('Error fetching shipments:', error);
            res.status(500).json({ error: 'Failed to fetch shipments' });
        }
    },
    async getById(req, res) {
        try {
            const { id } = req.params;
            const shipment = await shipmentService_1.shipmentService.getById(id);
            if (!shipment) {
                return res.status(404).json({ error: 'Shipment not found' });
            }
            res.json(shipment);
        }
        catch (error) {
            console.error('Error fetching shipment:', error);
            res.status(500).json({ error: 'Failed to fetch shipment' });
        }
    },
    async create(req, res) {
        try {
            const data = createShipmentSchema.parse(req.body);
            const shipment = await shipmentService_1.shipmentService.create(data);
            res.status(201).json(shipment);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error creating shipment:', error);
            res.status(500).json({ error: 'Failed to create shipment' });
        }
    },
    async updateStatus(req, res) {
        try {
            const { id } = req.params;
            const { status } = updateStatusSchema.parse(req.body);
            const shipment = await shipmentService_1.shipmentService.updateStatus(id, status);
            res.json(shipment);
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error updating shipment status:', error);
            res.status(500).json({ error: 'Failed to update shipment status' });
        }
    },
    async delete(req, res) {
        try {
            const { id } = req.params;
            await shipmentService_1.shipmentService.delete(id);
            res.status(204).send();
        }
        catch (error) {
            console.error('Error deleting shipment:', error);
            res.status(500).json({ error: 'Failed to delete shipment' });
        }
    },
    async getByEdge(req, res) {
        try {
            const { edgeId } = req.params;
            const shipments = await shipmentService_1.shipmentService.getByEdge(edgeId);
            res.json(shipments);
        }
        catch (error) {
            console.error('Error fetching shipments by edge:', error);
            res.status(500).json({ error: 'Failed to fetch shipments' });
        }
    },
    async getByStatus(req, res) {
        try {
            const { status } = req.params;
            const validStatuses = ['PENDING', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'];
            if (!validStatuses.includes(status.toUpperCase())) {
                return res.status(400).json({ error: 'Invalid status' });
            }
            const shipments = await shipmentService_1.shipmentService.getByStatus(status.toUpperCase());
            res.json(shipments);
        }
        catch (error) {
            console.error('Error fetching shipments by status:', error);
            res.status(500).json({ error: 'Failed to fetch shipments' });
        }
    },
    async getInTransit(req, res) {
        try {
            const shipments = await shipmentService_1.shipmentService.getInTransit();
            res.json(shipments);
        }
        catch (error) {
            console.error('Error fetching in-transit shipments:', error);
            res.status(500).json({ error: 'Failed to fetch shipments' });
        }
    },
};
//# sourceMappingURL=shipmentController.js.map
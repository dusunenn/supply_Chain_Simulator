import { Request, Response } from 'express';
import { shipmentService } from '../services/shipmentService';
import { z } from 'zod';

const createShipmentSchema = z.object({
  edgeId: z.string().min(1),
  productId: z.string().min(1),
  quantity: z.number().positive(),
});

const updateStatusSchema = z.object({
  status: z.enum(['PENDING', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED']),
});

export const shipmentController = {
  async getAll(req: Request, res: Response) {
    try {
      const shipments = await shipmentService.getAll();
      res.json(shipments);
    } catch (error) {
      console.error('Error fetching shipments:', error);
      res.status(500).json({ error: 'Failed to fetch shipments' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const shipment = await shipmentService.getById(id);
      if (!shipment) {
        return res.status(404).json({ error: 'Shipment not found' });
      }
      res.json(shipment);
    } catch (error) {
      console.error('Error fetching shipment:', error);
      res.status(500).json({ error: 'Failed to fetch shipment' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const data = createShipmentSchema.parse(req.body);
      const shipment = await shipmentService.create(data);
      res.status(201).json(shipment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error creating shipment:', error);
      res.status(500).json({ error: 'Failed to create shipment' });
    }
  },

  async updateStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = updateStatusSchema.parse(req.body);
      const shipment = await shipmentService.updateStatus(id, status);
      res.json(shipment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error updating shipment status:', error);
      res.status(500).json({ error: 'Failed to update shipment status' });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await shipmentService.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting shipment:', error);
      res.status(500).json({ error: 'Failed to delete shipment' });
    }
  },

  async getByEdge(req: Request, res: Response) {
    try {
      const { edgeId } = req.params;
      const shipments = await shipmentService.getByEdge(edgeId);
      res.json(shipments);
    } catch (error) {
      console.error('Error fetching shipments by edge:', error);
      res.status(500).json({ error: 'Failed to fetch shipments' });
    }
  },

  async getByStatus(req: Request, res: Response) {
    try {
      const { status } = req.params;
      const validStatuses = ['PENDING', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'];
      if (!validStatuses.includes(status.toUpperCase())) {
        return res.status(400).json({ error: 'Invalid status' });
      }
      const shipments = await shipmentService.getByStatus(status.toUpperCase() as any);
      res.json(shipments);
    } catch (error) {
      console.error('Error fetching shipments by status:', error);
      res.status(500).json({ error: 'Failed to fetch shipments' });
    }
  },

  async getInTransit(req: Request, res: Response) {
    try {
      const shipments = await shipmentService.getInTransit();
      res.json(shipments);
    } catch (error) {
      console.error('Error fetching in-transit shipments:', error);
      res.status(500).json({ error: 'Failed to fetch shipments' });
    }
  },
};

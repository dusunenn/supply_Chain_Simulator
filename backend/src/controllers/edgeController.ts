import { Request, Response } from 'express';
import { edgeService } from '../services/edgeService';
import { z } from 'zod';

const createEdgeSchema = z.object({
  sourceId: z.string().min(1),
  targetId: z.string().min(1),
  transportType: z.enum(['TRUCK', 'SHIP', 'AIR', 'RAIL']).optional(),
  leadTime: z.number().positive().optional(),
});

const updateEdgeSchema = z.object({
  transportType: z.enum(['TRUCK', 'SHIP', 'AIR', 'RAIL']).optional(),
  leadTime: z.number().positive().optional(),
});

export const edgeController = {
  async getAll(req: Request, res: Response) {
    try {
      const edges = await edgeService.getAll();
      res.json(edges);
    } catch (error) {
      console.error('Error fetching edges:', error);
      res.status(500).json({ error: 'Failed to fetch edges' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const edge = await edgeService.getById(id);
      if (!edge) {
        return res.status(404).json({ error: 'Edge not found' });
      }
      res.json(edge);
    } catch (error) {
      console.error('Error fetching edge:', error);
      res.status(500).json({ error: 'Failed to fetch edge' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const data = createEdgeSchema.parse(req.body);
      const edge = await edgeService.create(data);
      res.status(201).json(edge);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error creating edge:', error);
      res.status(500).json({ error: 'Failed to create edge' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = updateEdgeSchema.parse(req.body);
      const edge = await edgeService.update(id, data);
      res.json(edge);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error updating edge:', error);
      res.status(500).json({ error: 'Failed to update edge' });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await edgeService.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting edge:', error);
      res.status(500).json({ error: 'Failed to delete edge' });
    }
  },

  async getByNode(req: Request, res: Response) {
    try {
      const { nodeId } = req.params;
      const edges = await edgeService.getByNodeId(nodeId);
      res.json(edges);
    } catch (error) {
      console.error('Error fetching edges by node:', error);
      res.status(500).json({ error: 'Failed to fetch edges' });
    }
  },
};

import { Request, Response } from 'express';
import { nodeService } from '../services/nodeService';
import { z } from 'zod';
import { Prisma } from '@prisma/client';

const createNodeSchema = z.object({
  type: z.enum(['SUPPLIER', 'WAREHOUSE', 'FACTORY', 'CUSTOMER']),
  name: z.string().min(1),
  metadata: z.any().optional(),
  positionX: z.number().optional(),
  positionY: z.number().optional(),
});

const updateNodeSchema = z.object({
  type: z.enum(['SUPPLIER', 'WAREHOUSE', 'FACTORY', 'CUSTOMER']).optional(),
  name: z.string().min(1).optional(),
  metadata: z.any().optional(),
  positionX: z.number().optional(),
  positionY: z.number().optional(),
});

export const nodeController = {
  async getAll(req: Request, res: Response) {
    try {
      const nodes = await nodeService.getAll();
      res.json(nodes);
    } catch (error) {
      console.error('Error fetching nodes:', error);
      res.status(500).json({ error: 'Failed to fetch nodes' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const node = await nodeService.getById(id);
      if (!node) {
        return res.status(404).json({ error: 'Node not found' });
      }
      res.json(node);
    } catch (error) {
      console.error('Error fetching node:', error);
      res.status(500).json({ error: 'Failed to fetch node' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const data = createNodeSchema.parse(req.body);
      const node = await nodeService.create({
        ...data,
        metadata: data.metadata as Prisma.InputJsonValue,
      });
      res.status(201).json(node);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error creating node:', error);
      res.status(500).json({ error: 'Failed to create node' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = updateNodeSchema.parse(req.body);
      const node = await nodeService.update(id, {
        ...data,
        metadata: data.metadata as Prisma.InputJsonValue,
      });
      res.json(node);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error updating node:', error);
      res.status(500).json({ error: 'Failed to update node' });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await nodeService.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting node:', error);
      res.status(500).json({ error: 'Failed to delete node' });
    }
  },

  async getByType(req: Request, res: Response) {
    try {
      const { type } = req.params;
      const validTypes = ['SUPPLIER', 'WAREHOUSE', 'FACTORY', 'CUSTOMER'];
      if (!validTypes.includes(type.toUpperCase())) {
        return res.status(400).json({ error: 'Invalid node type' });
      }
      const nodes = await nodeService.getByType(type.toUpperCase() as any);
      res.json(nodes);
    } catch (error) {
      console.error('Error fetching nodes by type:', error);
      res.status(500).json({ error: 'Failed to fetch nodes' });
    }
  },
};

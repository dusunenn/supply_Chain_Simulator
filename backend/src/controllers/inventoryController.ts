import { Request, Response } from 'express';
import { inventoryService } from '../services/inventoryService';
import { z } from 'zod';

const upsertInventorySchema = z.object({
  nodeId: z.string().min(1),
  productId: z.string().min(1),
  quantity: z.number().min(0),
});

const transferInventorySchema = z.object({
  sourceNodeId: z.string().min(1),
  targetNodeId: z.string().min(1),
  productId: z.string().min(1),
  quantity: z.number().positive(),
});

const adjustInventorySchema = z.object({
  nodeId: z.string().min(1),
  productId: z.string().min(1),
  delta: z.number(),
});

export const inventoryController = {
  async getAll(req: Request, res: Response) {
    try {
      const inventory = await inventoryService.getAll();
      res.json(inventory);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      res.status(500).json({ error: 'Failed to fetch inventory' });
    }
  },

  async getByNode(req: Request, res: Response) {
    try {
      const { nodeId } = req.params;
      const inventory = await inventoryService.getByNode(nodeId);
      res.json(inventory);
    } catch (error) {
      console.error('Error fetching inventory by node:', error);
      res.status(500).json({ error: 'Failed to fetch inventory' });
    }
  },

  async getByProduct(req: Request, res: Response) {
    try {
      const { productId } = req.params;
      const inventory = await inventoryService.getByProduct(productId);
      res.json(inventory);
    } catch (error) {
      console.error('Error fetching inventory by product:', error);
      res.status(500).json({ error: 'Failed to fetch inventory' });
    }
  },

  async upsert(req: Request, res: Response) {
    try {
      const data = upsertInventorySchema.parse(req.body);
      const inventory = await inventoryService.upsert(data);
      res.json(inventory);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error upserting inventory:', error);
      res.status(500).json({ error: 'Failed to update inventory' });
    }
  },

  async adjust(req: Request, res: Response) {
    try {
      const data = adjustInventorySchema.parse(req.body);
      const inventory = await inventoryService.adjustQuantity(
        data.nodeId,
        data.productId,
        data.delta
      );
      res.json(inventory);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      if (error instanceof Error && error.message.includes('Insufficient')) {
        return res.status(400).json({ error: error.message });
      }
      console.error('Error adjusting inventory:', error);
      res.status(500).json({ error: 'Failed to adjust inventory' });
    }
  },

  async transfer(req: Request, res: Response) {
    try {
      const data = transferInventorySchema.parse(req.body);
      const result = await inventoryService.transfer(data);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      if (error instanceof Error && error.message.includes('Insufficient')) {
        return res.status(400).json({ error: error.message });
      }
      console.error('Error transferring inventory:', error);
      res.status(500).json({ error: 'Failed to transfer inventory' });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await inventoryService.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting inventory:', error);
      res.status(500).json({ error: 'Failed to delete inventory' });
    }
  },

  async getLowStock(req: Request, res: Response) {
    try {
      const threshold = req.query.threshold
        ? parseInt(req.query.threshold as string)
        : 10;
      const lowStock = await inventoryService.getLowStock(threshold);
      res.json(lowStock);
    } catch (error) {
      console.error('Error fetching low stock:', error);
      res.status(500).json({ error: 'Failed to fetch low stock' });
    }
  },
};

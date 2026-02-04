import { Request, Response } from 'express';
import { productService } from '../services/productService';
import { z } from 'zod';

const createProductSchema = z.object({
  name: z.string().min(1),
  sku: z.string().min(1),
  unit: z.string().optional(),
});

const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  sku: z.string().min(1).optional(),
  unit: z.string().optional(),
});

const createBomItemSchema = z.object({
  parentProductId: z.string().min(1),
  childProductId: z.string().min(1),
  quantity: z.number().positive(),
});

export const productController = {
  async getAll(req: Request, res: Response) {
    try {
      const products = await productService.getAll();
      res.json(products);
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await productService.getById(id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const data = createProductSchema.parse(req.body);
      const product = await productService.create(data);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error creating product:', error);
      res.status(500).json({ error: 'Failed to create product' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = updateProductSchema.parse(req.body);
      const product = await productService.update(id, data);
      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error updating product:', error);
      res.status(500).json({ error: 'Failed to update product' });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await productService.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ error: 'Failed to delete product' });
    }
  },

  async getProductTree(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const tree = await productService.getProductTree(id);
      res.json(tree);
    } catch (error) {
      console.error('Error fetching product tree:', error);
      res.status(500).json({ error: 'Failed to fetch product tree' });
    }
  },

  async addBomItem(req: Request, res: Response) {
    try {
      const data = createBomItemSchema.parse(req.body);
      const bomItem = await productService.addBomItem(data);
      res.status(201).json(bomItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error adding BOM item:', error);
      res.status(500).json({ error: 'Failed to add BOM item' });
    }
  },

  async updateBomItem(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { quantity } = z.object({ quantity: z.number().positive() }).parse(req.body);
      const bomItem = await productService.updateBomItem(id, quantity);
      res.json(bomItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error updating BOM item:', error);
      res.status(500).json({ error: 'Failed to update BOM item' });
    }
  },

  async deleteBomItem(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await productService.deleteBomItem(id);
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting BOM item:', error);
      res.status(500).json({ error: 'Failed to delete BOM item' });
    }
  },

  async getBomItems(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const bomItems = await productService.getBomItems(id);
      res.json(bomItems);
    } catch (error) {
      console.error('Error fetching BOM items:', error);
      res.status(500).json({ error: 'Failed to fetch BOM items' });
    }
  },
};

import { Request, Response } from 'express';
import { analyticsService } from '../services/analyticsService';
import { z } from 'zod';

const pathLeadTimeSchema = z.object({
  nodeIds: z.array(z.string().min(1)).min(2),
});

export const analyticsController = {
  async getDashboardStats(req: Request, res: Response) {
    try {
      const stats = await analyticsService.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      res.status(500).json({ error: 'Failed to fetch dashboard stats' });
    }
  },

  async getSupplyChainPaths(req: Request, res: Response) {
    try {
      const paths = await analyticsService.findSupplyChainPaths();
      res.json(paths);
    } catch (error) {
      console.error('Error fetching supply chain paths:', error);
      res.status(500).json({ error: 'Failed to fetch supply chain paths' });
    }
  },

  async calculatePathLeadTime(req: Request, res: Response) {
    try {
      const { nodeIds } = pathLeadTimeSchema.parse(req.body);
      const leadTime = await analyticsService.calculatePathLeadTime(nodeIds);
      res.json({ leadTime, unit: 'days' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error('Error calculating path lead time:', error);
      res.status(500).json({ error: 'Failed to calculate lead time' });
    }
  },

  async getBottlenecks(req: Request, res: Response) {
    try {
      const bottlenecks = await analyticsService.findBottlenecks();
      res.json(bottlenecks);
    } catch (error) {
      console.error('Error finding bottlenecks:', error);
      res.status(500).json({ error: 'Failed to find bottlenecks' });
    }
  },

  async getInventorySummary(req: Request, res: Response) {
    try {
      const summary = await analyticsService.getInventorySummary();
      res.json(summary);
    } catch (error) {
      console.error('Error fetching inventory summary:', error);
      res.status(500).json({ error: 'Failed to fetch inventory summary' });
    }
  },

  async getShipmentTimeline(req: Request, res: Response) {
    try {
      const days = req.query.days ? parseInt(req.query.days as string) : 30;
      const timeline = await analyticsService.getShipmentTimeline(days);
      res.json(timeline);
    } catch (error) {
      console.error('Error fetching shipment timeline:', error);
      res.status(500).json({ error: 'Failed to fetch shipment timeline' });
    }
  },
};

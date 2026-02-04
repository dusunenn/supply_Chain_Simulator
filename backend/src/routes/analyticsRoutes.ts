import { Router } from 'express';
import { analyticsController } from '../controllers/analyticsController';

const router = Router();

router.get('/dashboard', analyticsController.getDashboardStats);
router.get('/paths', analyticsController.getSupplyChainPaths);
router.get('/bottlenecks', analyticsController.getBottlenecks);
router.get('/inventory-summary', analyticsController.getInventorySummary);
router.get('/shipment-timeline', analyticsController.getShipmentTimeline);
router.post('/lead-time', analyticsController.calculatePathLeadTime);

export default router;

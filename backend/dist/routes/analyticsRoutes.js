"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analyticsController_1 = require("../controllers/analyticsController");
const router = (0, express_1.Router)();
router.get('/dashboard', analyticsController_1.analyticsController.getDashboardStats);
router.get('/paths', analyticsController_1.analyticsController.getSupplyChainPaths);
router.get('/bottlenecks', analyticsController_1.analyticsController.getBottlenecks);
router.get('/inventory-summary', analyticsController_1.analyticsController.getInventorySummary);
router.get('/shipment-timeline', analyticsController_1.analyticsController.getShipmentTimeline);
router.post('/lead-time', analyticsController_1.analyticsController.calculatePathLeadTime);
exports.default = router;
//# sourceMappingURL=analyticsRoutes.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsController = void 0;
const analyticsService_1 = require("../services/analyticsService");
const zod_1 = require("zod");
const pathLeadTimeSchema = zod_1.z.object({
    nodeIds: zod_1.z.array(zod_1.z.string().min(1)).min(2),
});
exports.analyticsController = {
    async getDashboardStats(req, res) {
        try {
            const stats = await analyticsService_1.analyticsService.getDashboardStats();
            res.json(stats);
        }
        catch (error) {
            console.error('Error fetching dashboard stats:', error);
            res.status(500).json({ error: 'Failed to fetch dashboard stats' });
        }
    },
    async getSupplyChainPaths(req, res) {
        try {
            const paths = await analyticsService_1.analyticsService.findSupplyChainPaths();
            res.json(paths);
        }
        catch (error) {
            console.error('Error fetching supply chain paths:', error);
            res.status(500).json({ error: 'Failed to fetch supply chain paths' });
        }
    },
    async calculatePathLeadTime(req, res) {
        try {
            const { nodeIds } = pathLeadTimeSchema.parse(req.body);
            const leadTime = await analyticsService_1.analyticsService.calculatePathLeadTime(nodeIds);
            res.json({ leadTime, unit: 'days' });
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ error: error.errors });
            }
            console.error('Error calculating path lead time:', error);
            res.status(500).json({ error: 'Failed to calculate lead time' });
        }
    },
    async getBottlenecks(req, res) {
        try {
            const bottlenecks = await analyticsService_1.analyticsService.findBottlenecks();
            res.json(bottlenecks);
        }
        catch (error) {
            console.error('Error finding bottlenecks:', error);
            res.status(500).json({ error: 'Failed to find bottlenecks' });
        }
    },
    async getInventorySummary(req, res) {
        try {
            const summary = await analyticsService_1.analyticsService.getInventorySummary();
            res.json(summary);
        }
        catch (error) {
            console.error('Error fetching inventory summary:', error);
            res.status(500).json({ error: 'Failed to fetch inventory summary' });
        }
    },
    async getShipmentTimeline(req, res) {
        try {
            const days = req.query.days ? parseInt(req.query.days) : 30;
            const timeline = await analyticsService_1.analyticsService.getShipmentTimeline(days);
            res.json(timeline);
        }
        catch (error) {
            console.error('Error fetching shipment timeline:', error);
            res.status(500).json({ error: 'Failed to fetch shipment timeline' });
        }
    },
};
//# sourceMappingURL=analyticsController.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsService = void 0;
const prisma_1 = require("../utils/prisma");
exports.analyticsService = {
    async getDashboardStats() {
        const [nodes, edges, products, shipments, lowStock] = await Promise.all([
            prisma_1.prisma.node.count(),
            prisma_1.prisma.edge.count(),
            prisma_1.prisma.product.count(),
            prisma_1.prisma.shipment.groupBy({
                by: ['status'],
                _count: true,
            }),
            prisma_1.prisma.inventory.count({
                where: { quantity: { lte: 10 } },
            }),
        ]);
        const shipmentStats = shipments.reduce((acc, s) => {
            acc[s.status] = s._count;
            return acc;
        }, {});
        return {
            totalNodes: nodes,
            totalEdges: edges,
            totalProducts: products,
            shipmentsInTransit: shipmentStats['IN_TRANSIT'] || 0,
            shipmentsPending: shipmentStats['PENDING'] || 0,
            shipmentsDelivered: shipmentStats['DELIVERED'] || 0,
            lowStockAlerts: lowStock,
        };
    },
    // Find all paths from suppliers to customers using recursive CTE
    async findSupplyChainPaths() {
        const result = await prisma_1.prisma.$queryRaw `
      WITH RECURSIVE supply_paths AS (
        -- Start from suppliers
        SELECT
          n.id,
          n.name,
          n.type::text,
          ARRAY[n.id] as path,
          0 as depth
        FROM nodes n
        WHERE n.type = 'SUPPLIER'

        UNION ALL

        -- Follow edges to connected nodes
        SELECT
          n.id,
          n.name,
          n.type::text,
          sp.path || n.id,
          sp.depth + 1
        FROM nodes n
        JOIN edges e ON n.id = e.target_id
        JOIN supply_paths sp ON e.source_id = sp.id
        WHERE NOT n.id = ANY(sp.path)  -- Prevent cycles
          AND sp.depth < 10  -- Limit depth
      )
      SELECT * FROM supply_paths
      WHERE type = 'CUSTOMER'
      ORDER BY depth;
    `;
        return result;
    },
    // Calculate total lead time for a path
    async calculatePathLeadTime(nodeIds) {
        if (nodeIds.length < 2)
            return 0;
        let totalLeadTime = 0;
        for (let i = 0; i < nodeIds.length - 1; i++) {
            const edge = await prisma_1.prisma.edge.findFirst({
                where: {
                    sourceId: nodeIds[i],
                    targetId: nodeIds[i + 1],
                },
            });
            if (edge) {
                totalLeadTime += edge.leadTime;
            }
        }
        return totalLeadTime;
    },
    // Find bottlenecks (nodes with high incoming vs outgoing ratio)
    async findBottlenecks() {
        const nodes = await prisma_1.prisma.node.findMany({
            include: {
                incomingEdges: true,
                outgoingEdges: true,
                inventory: true,
            },
        });
        return nodes
            .filter((node) => node.type !== 'SUPPLIER' && node.type !== 'CUSTOMER')
            .map((node) => ({
            id: node.id,
            name: node.name,
            type: node.type,
            incomingCount: node.incomingEdges.length,
            outgoingCount: node.outgoingEdges.length,
            totalInventory: node.inventory.reduce((sum, inv) => sum + inv.quantity, 0),
            bottleneckScore: node.outgoingEdges.length > 0
                ? node.incomingEdges.length / node.outgoingEdges.length
                : node.incomingEdges.length,
        }))
            .sort((a, b) => b.bottleneckScore - a.bottleneckScore);
    },
    // Get inventory summary by node type
    async getInventorySummary() {
        const result = await prisma_1.prisma.$queryRaw `
      SELECT
        n.type::text,
        COALESCE(SUM(i.quantity), 0) as total_quantity,
        COUNT(DISTINCT i.product_id) as product_count
      FROM nodes n
      LEFT JOIN inventory i ON n.id = i.node_id
      GROUP BY n.type
      ORDER BY total_quantity DESC;
    `;
        return result;
    },
    // Get shipment timeline
    async getShipmentTimeline(days = 30) {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        return prisma_1.prisma.shipment.findMany({
            where: {
                createdAt: { gte: startDate },
            },
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
            orderBy: { createdAt: 'asc' },
        });
    },
};
//# sourceMappingURL=analyticsService.js.map
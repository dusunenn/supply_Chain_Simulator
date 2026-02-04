interface PathNode {
    id: string;
    name: string;
    type: string;
    path: string[];
    depth: number;
}
export declare const analyticsService: {
    getDashboardStats(): Promise<{
        totalNodes: number;
        totalEdges: number;
        totalProducts: number;
        shipmentsInTransit: number;
        shipmentsPending: number;
        shipmentsDelivered: number;
        lowStockAlerts: number;
    }>;
    findSupplyChainPaths(): Promise<PathNode[]>;
    calculatePathLeadTime(nodeIds: string[]): Promise<number>;
    findBottlenecks(): Promise<{
        id: string;
        name: string;
        type: import(".prisma/client").$Enums.NodeType;
        incomingCount: number;
        outgoingCount: number;
        totalInventory: number;
        bottleneckScore: number;
    }[]>;
    getInventorySummary(): Promise<{
        type: string;
        total_quantity: number;
        product_count: number;
    }[]>;
    getShipmentTimeline(days?: number): Promise<({
        edge: {
            target: {
                id: string;
                type: import(".prisma/client").$Enums.NodeType;
                name: string;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                positionX: number;
                positionY: number;
                createdAt: Date;
                updatedAt: Date;
            };
            source: {
                id: string;
                type: import(".prisma/client").$Enums.NodeType;
                name: string;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                positionX: number;
                positionY: number;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            transportType: import(".prisma/client").$Enums.TransportType;
            leadTime: number;
            targetId: string;
            sourceId: string;
        };
        product: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string;
            unit: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productId: string;
        status: import(".prisma/client").$Enums.ShipmentStatus;
        edgeId: string;
        shippedAt: Date | null;
    })[]>;
};
export {};
//# sourceMappingURL=analyticsService.d.ts.map
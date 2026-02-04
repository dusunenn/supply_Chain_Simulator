import { TransportType } from '@prisma/client';
export interface CreateEdgeInput {
    sourceId: string;
    targetId: string;
    transportType?: TransportType;
    leadTime?: number;
}
export interface UpdateEdgeInput {
    transportType?: TransportType;
    leadTime?: number;
}
export declare const edgeService: {
    getAll(): Promise<({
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
        shipments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            quantity: number;
            productId: string;
            status: import(".prisma/client").$Enums.ShipmentStatus;
            edgeId: string;
            shippedAt: Date | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        transportType: import(".prisma/client").$Enums.TransportType;
        leadTime: number;
        targetId: string;
        sourceId: string;
    })[]>;
    getById(id: string): Promise<({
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
        shipments: ({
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
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        transportType: import(".prisma/client").$Enums.TransportType;
        leadTime: number;
        targetId: string;
        sourceId: string;
    }) | null>;
    create(data: CreateEdgeInput): Promise<{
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
    }>;
    update(id: string, data: UpdateEdgeInput): Promise<{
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
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        transportType: import(".prisma/client").$Enums.TransportType;
        leadTime: number;
        targetId: string;
        sourceId: string;
    }>;
    getByNodeId(nodeId: string): Promise<({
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
    })[]>;
};
//# sourceMappingURL=edgeService.d.ts.map
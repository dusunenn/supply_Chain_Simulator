import { ShipmentStatus } from '@prisma/client';
export interface CreateShipmentInput {
    edgeId: string;
    productId: string;
    quantity: number;
}
export declare const shipmentService: {
    getAll(): Promise<({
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
    getById(id: string): Promise<({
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
    }) | null>;
    create(data: CreateShipmentInput): Promise<{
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
    }>;
    updateStatus(id: string, status: ShipmentStatus): Promise<{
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
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productId: string;
        status: import(".prisma/client").$Enums.ShipmentStatus;
        edgeId: string;
        shippedAt: Date | null;
    }>;
    getByEdge(edgeId: string): Promise<({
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
    getByStatus(status: ShipmentStatus): Promise<({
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
    getInTransit(): Promise<({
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
//# sourceMappingURL=shipmentService.d.ts.map
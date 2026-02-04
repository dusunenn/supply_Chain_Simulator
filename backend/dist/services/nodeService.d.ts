import { NodeType, Prisma } from '@prisma/client';
export interface CreateNodeInput {
    type: NodeType;
    name: string;
    metadata?: Prisma.InputJsonValue;
    positionX?: number;
    positionY?: number;
}
export interface UpdateNodeInput {
    type?: NodeType;
    name?: string;
    metadata?: Prisma.InputJsonValue;
    positionX?: number;
    positionY?: number;
}
export declare const nodeService: {
    getAll(): Promise<({
        inventory: ({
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
            nodeId: string;
        })[];
        outgoingEdges: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            transportType: import(".prisma/client").$Enums.TransportType;
            leadTime: number;
            targetId: string;
            sourceId: string;
        }[];
        incomingEdges: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            transportType: import(".prisma/client").$Enums.TransportType;
            leadTime: number;
            targetId: string;
            sourceId: string;
        }[];
    } & {
        id: string;
        type: import(".prisma/client").$Enums.NodeType;
        name: string;
        metadata: Prisma.JsonValue | null;
        positionX: number;
        positionY: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    getById(id: string): Promise<({
        inventory: ({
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
            nodeId: string;
        })[];
        outgoingEdges: ({
            target: {
                id: string;
                type: import(".prisma/client").$Enums.NodeType;
                name: string;
                metadata: Prisma.JsonValue | null;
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
        })[];
        incomingEdges: ({
            source: {
                id: string;
                type: import(".prisma/client").$Enums.NodeType;
                name: string;
                metadata: Prisma.JsonValue | null;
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
        })[];
    } & {
        id: string;
        type: import(".prisma/client").$Enums.NodeType;
        name: string;
        metadata: Prisma.JsonValue | null;
        positionX: number;
        positionY: number;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    create(data: CreateNodeInput): Promise<{
        id: string;
        type: import(".prisma/client").$Enums.NodeType;
        name: string;
        metadata: Prisma.JsonValue | null;
        positionX: number;
        positionY: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, data: UpdateNodeInput): Promise<{
        id: string;
        type: import(".prisma/client").$Enums.NodeType;
        name: string;
        metadata: Prisma.JsonValue | null;
        positionX: number;
        positionY: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(id: string): Promise<{
        id: string;
        type: import(".prisma/client").$Enums.NodeType;
        name: string;
        metadata: Prisma.JsonValue | null;
        positionX: number;
        positionY: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getByType(type: NodeType): Promise<({
        inventory: ({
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
            nodeId: string;
        })[];
    } & {
        id: string;
        type: import(".prisma/client").$Enums.NodeType;
        name: string;
        metadata: Prisma.JsonValue | null;
        positionX: number;
        positionY: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
};
//# sourceMappingURL=nodeService.d.ts.map
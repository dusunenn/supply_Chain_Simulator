export interface CreateInventoryInput {
    nodeId: string;
    productId: string;
    quantity: number;
}
export interface TransferInventoryInput {
    sourceNodeId: string;
    targetNodeId: string;
    productId: string;
    quantity: number;
}
export declare const inventoryService: {
    getAll(): Promise<({
        node: {
            id: string;
            type: import(".prisma/client").$Enums.NodeType;
            name: string;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
            positionX: number;
            positionY: number;
            createdAt: Date;
            updatedAt: Date;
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
        nodeId: string;
    })[]>;
    getByNode(nodeId: string): Promise<({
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
    })[]>;
    getByProduct(productId: string): Promise<({
        node: {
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
        quantity: number;
        productId: string;
        nodeId: string;
    })[]>;
    upsert(data: CreateInventoryInput): Promise<{
        node: {
            id: string;
            type: import(".prisma/client").$Enums.NodeType;
            name: string;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
            positionX: number;
            positionY: number;
            createdAt: Date;
            updatedAt: Date;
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
        nodeId: string;
    }>;
    adjustQuantity(nodeId: string, productId: string, delta: number): Promise<{
        node: {
            id: string;
            type: import(".prisma/client").$Enums.NodeType;
            name: string;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
            positionX: number;
            positionY: number;
            createdAt: Date;
            updatedAt: Date;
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
        nodeId: string;
    }>;
    transfer(data: TransferInventoryInput): Promise<{
        success: boolean;
        quantity: number;
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productId: string;
        nodeId: string;
    }>;
    getLowStock(threshold?: number): Promise<({
        node: {
            id: string;
            type: import(".prisma/client").$Enums.NodeType;
            name: string;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
            positionX: number;
            positionY: number;
            createdAt: Date;
            updatedAt: Date;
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
        nodeId: string;
    })[]>;
};
//# sourceMappingURL=inventoryService.d.ts.map
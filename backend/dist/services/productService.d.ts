export interface CreateProductInput {
    name: string;
    sku: string;
    unit?: string;
}
export interface UpdateProductInput {
    name?: string;
    sku?: string;
    unit?: string;
}
export interface CreateBomItemInput {
    parentProductId: string;
    childProductId: string;
    quantity: number;
}
interface ProductTreeNode {
    id: string;
    name: string;
    sku: string;
    parent_id: string | null;
    quantity: number;
    level: number;
}
export declare const productService: {
    getAll(): Promise<({
        parentBomItems: ({
            childProduct: {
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
            parentProductId: string;
            childProductId: string;
        })[];
        childBomItems: ({
            parentProduct: {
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
            parentProductId: string;
            childProductId: string;
        })[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        sku: string;
        unit: string;
    })[]>;
    getById(id: string): Promise<({
        inventory: ({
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
        })[];
        parentBomItems: ({
            childProduct: {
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
            parentProductId: string;
            childProductId: string;
        })[];
        childBomItems: ({
            parentProduct: {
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
            parentProductId: string;
            childProductId: string;
        })[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        sku: string;
        unit: string;
    }) | null>;
    create(data: CreateProductInput): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        sku: string;
        unit: string;
    }>;
    update(id: string, data: UpdateProductInput): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        sku: string;
        unit: string;
    }>;
    delete(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        sku: string;
        unit: string;
    }>;
    getProductTree(productId: string): Promise<ProductTreeNode[]>;
    addBomItem(data: CreateBomItemInput): Promise<{
        childProduct: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string;
            unit: string;
        };
        parentProduct: {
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
        parentProductId: string;
        childProductId: string;
    }>;
    updateBomItem(id: string, quantity: number): Promise<{
        childProduct: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string;
            unit: string;
        };
        parentProduct: {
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
        parentProductId: string;
        childProductId: string;
    }>;
    deleteBomItem(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        parentProductId: string;
        childProductId: string;
    }>;
    getBomItems(productId: string): Promise<({
        childProduct: {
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
        parentProductId: string;
        childProductId: string;
    })[]>;
};
export {};
//# sourceMappingURL=productService.d.ts.map
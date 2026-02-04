"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productService = void 0;
const prisma_1 = require("../utils/prisma");
exports.productService = {
    async getAll() {
        return prisma_1.prisma.product.findMany({
            include: {
                parentBomItems: {
                    include: { childProduct: true },
                },
                childBomItems: {
                    include: { parentProduct: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    },
    async getById(id) {
        return prisma_1.prisma.product.findUnique({
            where: { id },
            include: {
                parentBomItems: {
                    include: { childProduct: true },
                },
                childBomItems: {
                    include: { parentProduct: true },
                },
                inventory: {
                    include: { node: true },
                },
            },
        });
    },
    async create(data) {
        return prisma_1.prisma.product.create({
            data: {
                name: data.name,
                sku: data.sku,
                unit: data.unit || 'piece',
            },
        });
    },
    async update(id, data) {
        return prisma_1.prisma.product.update({
            where: { id },
            data,
        });
    },
    async delete(id) {
        return prisma_1.prisma.product.delete({
            where: { id },
        });
    },
    // Recursive CTE to get product tree (BOM explosion)
    async getProductTree(productId) {
        const result = await prisma_1.prisma.$queryRaw `
      WITH RECURSIVE product_tree AS (
        -- Base case: the root product
        SELECT
          p.id,
          p.name,
          p.sku,
          NULL::text as parent_id,
          1.0::float as quantity,
          0 as level
        FROM products p
        WHERE p.id = ${productId}

        UNION ALL

        -- Recursive case: child products
        SELECT
          p.id,
          p.name,
          p.sku,
          b.parent_product_id as parent_id,
          b.quantity,
          pt.level + 1
        FROM products p
        JOIN bom_items b ON p.id = b.child_product_id
        JOIN product_tree pt ON b.parent_product_id = pt.id
        WHERE pt.level < 10  -- Prevent infinite recursion
      )
      SELECT * FROM product_tree
      ORDER BY level, name;
    `;
        return result;
    },
    // BOM Item operations
    async addBomItem(data) {
        return prisma_1.prisma.bomItem.create({
            data: {
                parentProductId: data.parentProductId,
                childProductId: data.childProductId,
                quantity: data.quantity,
            },
            include: {
                parentProduct: true,
                childProduct: true,
            },
        });
    },
    async updateBomItem(id, quantity) {
        return prisma_1.prisma.bomItem.update({
            where: { id },
            data: { quantity },
            include: {
                parentProduct: true,
                childProduct: true,
            },
        });
    },
    async deleteBomItem(id) {
        return prisma_1.prisma.bomItem.delete({
            where: { id },
        });
    },
    async getBomItems(productId) {
        return prisma_1.prisma.bomItem.findMany({
            where: { parentProductId: productId },
            include: {
                childProduct: true,
            },
        });
    },
};
//# sourceMappingURL=productService.js.map
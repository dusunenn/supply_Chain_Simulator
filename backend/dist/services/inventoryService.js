"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inventoryService = void 0;
const prisma_1 = require("../utils/prisma");
exports.inventoryService = {
    async getAll() {
        return prisma_1.prisma.inventory.findMany({
            include: {
                node: true,
                product: true,
            },
            orderBy: { updatedAt: 'desc' },
        });
    },
    async getByNode(nodeId) {
        return prisma_1.prisma.inventory.findMany({
            where: { nodeId },
            include: {
                product: true,
            },
        });
    },
    async getByProduct(productId) {
        return prisma_1.prisma.inventory.findMany({
            where: { productId },
            include: {
                node: true,
            },
        });
    },
    async upsert(data) {
        return prisma_1.prisma.inventory.upsert({
            where: {
                nodeId_productId: {
                    nodeId: data.nodeId,
                    productId: data.productId,
                },
            },
            update: {
                quantity: data.quantity,
            },
            create: {
                nodeId: data.nodeId,
                productId: data.productId,
                quantity: data.quantity,
            },
            include: {
                node: true,
                product: true,
            },
        });
    },
    async adjustQuantity(nodeId, productId, delta) {
        const existing = await prisma_1.prisma.inventory.findUnique({
            where: {
                nodeId_productId: { nodeId, productId },
            },
        });
        if (!existing) {
            if (delta < 0) {
                throw new Error('Cannot reduce inventory below zero');
            }
            return prisma_1.prisma.inventory.create({
                data: {
                    nodeId,
                    productId,
                    quantity: delta,
                },
                include: {
                    node: true,
                    product: true,
                },
            });
        }
        const newQuantity = existing.quantity + delta;
        if (newQuantity < 0) {
            throw new Error('Insufficient inventory');
        }
        return prisma_1.prisma.inventory.update({
            where: { id: existing.id },
            data: { quantity: newQuantity },
            include: {
                node: true,
                product: true,
            },
        });
    },
    async transfer(data) {
        return prisma_1.prisma.$transaction(async (tx) => {
            // Reduce from source
            const sourceInventory = await tx.inventory.findUnique({
                where: {
                    nodeId_productId: {
                        nodeId: data.sourceNodeId,
                        productId: data.productId,
                    },
                },
            });
            if (!sourceInventory || sourceInventory.quantity < data.quantity) {
                throw new Error('Insufficient inventory at source');
            }
            await tx.inventory.update({
                where: { id: sourceInventory.id },
                data: { quantity: sourceInventory.quantity - data.quantity },
            });
            // Add to target
            const targetInventory = await tx.inventory.findUnique({
                where: {
                    nodeId_productId: {
                        nodeId: data.targetNodeId,
                        productId: data.productId,
                    },
                },
            });
            if (targetInventory) {
                await tx.inventory.update({
                    where: { id: targetInventory.id },
                    data: { quantity: targetInventory.quantity + data.quantity },
                });
            }
            else {
                await tx.inventory.create({
                    data: {
                        nodeId: data.targetNodeId,
                        productId: data.productId,
                        quantity: data.quantity,
                    },
                });
            }
            return { success: true, quantity: data.quantity };
        });
    },
    async delete(id) {
        return prisma_1.prisma.inventory.delete({
            where: { id },
        });
    },
    async getLowStock(threshold = 10) {
        return prisma_1.prisma.inventory.findMany({
            where: {
                quantity: { lte: threshold },
            },
            include: {
                node: true,
                product: true,
            },
            orderBy: { quantity: 'asc' },
        });
    },
};
//# sourceMappingURL=inventoryService.js.map
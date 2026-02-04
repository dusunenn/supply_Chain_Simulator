"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nodeService = void 0;
const prisma_1 = require("../utils/prisma");
const client_1 = require("@prisma/client");
exports.nodeService = {
    async getAll() {
        return prisma_1.prisma.node.findMany({
            include: {
                outgoingEdges: true,
                incomingEdges: true,
                inventory: {
                    include: {
                        product: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    },
    async getById(id) {
        return prisma_1.prisma.node.findUnique({
            where: { id },
            include: {
                outgoingEdges: {
                    include: { target: true },
                },
                incomingEdges: {
                    include: { source: true },
                },
                inventory: {
                    include: { product: true },
                },
            },
        });
    },
    async create(data) {
        return prisma_1.prisma.node.create({
            data: {
                type: data.type,
                name: data.name,
                metadata: data.metadata ?? client_1.Prisma.JsonNull,
                positionX: data.positionX || 0,
                positionY: data.positionY || 0,
            },
        });
    },
    async update(id, data) {
        const updateData = {};
        if (data.type !== undefined)
            updateData.type = data.type;
        if (data.name !== undefined)
            updateData.name = data.name;
        if (data.metadata !== undefined)
            updateData.metadata = data.metadata;
        if (data.positionX !== undefined)
            updateData.positionX = data.positionX;
        if (data.positionY !== undefined)
            updateData.positionY = data.positionY;
        return prisma_1.prisma.node.update({
            where: { id },
            data: updateData,
        });
    },
    async delete(id) {
        return prisma_1.prisma.node.delete({
            where: { id },
        });
    },
    async getByType(type) {
        return prisma_1.prisma.node.findMany({
            where: { type },
            include: {
                inventory: {
                    include: { product: true },
                },
            },
        });
    },
};
//# sourceMappingURL=nodeService.js.map
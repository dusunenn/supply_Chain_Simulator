"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.edgeService = void 0;
const prisma_1 = require("../utils/prisma");
exports.edgeService = {
    async getAll() {
        return prisma_1.prisma.edge.findMany({
            include: {
                source: true,
                target: true,
                shipments: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    },
    async getById(id) {
        return prisma_1.prisma.edge.findUnique({
            where: { id },
            include: {
                source: true,
                target: true,
                shipments: {
                    include: { product: true },
                },
            },
        });
    },
    async create(data) {
        return prisma_1.prisma.edge.create({
            data: {
                sourceId: data.sourceId,
                targetId: data.targetId,
                transportType: data.transportType || 'TRUCK',
                leadTime: data.leadTime || 1,
            },
            include: {
                source: true,
                target: true,
            },
        });
    },
    async update(id, data) {
        return prisma_1.prisma.edge.update({
            where: { id },
            data,
            include: {
                source: true,
                target: true,
            },
        });
    },
    async delete(id) {
        return prisma_1.prisma.edge.delete({
            where: { id },
        });
    },
    async getByNodeId(nodeId) {
        return prisma_1.prisma.edge.findMany({
            where: {
                OR: [{ sourceId: nodeId }, { targetId: nodeId }],
            },
            include: {
                source: true,
                target: true,
            },
        });
    },
};
//# sourceMappingURL=edgeService.js.map
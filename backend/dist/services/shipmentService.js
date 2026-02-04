"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shipmentService = void 0;
const prisma_1 = require("../utils/prisma");
exports.shipmentService = {
    async getAll() {
        return prisma_1.prisma.shipment.findMany({
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    },
    async getById(id) {
        return prisma_1.prisma.shipment.findUnique({
            where: { id },
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
        });
    },
    async create(data) {
        return prisma_1.prisma.shipment.create({
            data: {
                edgeId: data.edgeId,
                productId: data.productId,
                quantity: data.quantity,
                status: 'PENDING',
            },
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
        });
    },
    async updateStatus(id, status) {
        const updateData = { status };
        if (status === 'IN_TRANSIT') {
            updateData.shippedAt = new Date();
        }
        return prisma_1.prisma.shipment.update({
            where: { id },
            data: updateData,
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
        });
    },
    async delete(id) {
        return prisma_1.prisma.shipment.delete({
            where: { id },
        });
    },
    async getByEdge(edgeId) {
        return prisma_1.prisma.shipment.findMany({
            where: { edgeId },
            include: {
                product: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    },
    async getByStatus(status) {
        return prisma_1.prisma.shipment.findMany({
            where: { status },
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    },
    async getInTransit() {
        return prisma_1.prisma.shipment.findMany({
            where: { status: 'IN_TRANSIT' },
            include: {
                edge: {
                    include: {
                        source: true,
                        target: true,
                    },
                },
                product: true,
            },
            orderBy: { shippedAt: 'asc' },
        });
    },
};
//# sourceMappingURL=shipmentService.js.map
import { prisma } from '../utils/prisma';
import { ShipmentStatus } from '@prisma/client';

export interface CreateShipmentInput {
  edgeId: string;
  productId: string;
  quantity: number;
}

export const shipmentService = {
  async getAll() {
    return prisma.shipment.findMany({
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

  async getById(id: string) {
    return prisma.shipment.findUnique({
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

  async create(data: CreateShipmentInput) {
    return prisma.shipment.create({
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

  async updateStatus(id: string, status: ShipmentStatus) {
    const updateData: { status: ShipmentStatus; shippedAt?: Date } = { status };

    if (status === 'IN_TRANSIT') {
      updateData.shippedAt = new Date();
    }

    return prisma.shipment.update({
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

  async delete(id: string) {
    return prisma.shipment.delete({
      where: { id },
    });
  },

  async getByEdge(edgeId: string) {
    return prisma.shipment.findMany({
      where: { edgeId },
      include: {
        product: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getByStatus(status: ShipmentStatus) {
    return prisma.shipment.findMany({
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
    return prisma.shipment.findMany({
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

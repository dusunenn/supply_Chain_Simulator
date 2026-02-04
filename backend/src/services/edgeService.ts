import { prisma } from '../utils/prisma';
import { TransportType } from '@prisma/client';

export interface CreateEdgeInput {
  sourceId: string;
  targetId: string;
  transportType?: TransportType;
  leadTime?: number;
}

export interface UpdateEdgeInput {
  transportType?: TransportType;
  leadTime?: number;
}

export const edgeService = {
  async getAll() {
    return prisma.edge.findMany({
      include: {
        source: true,
        target: true,
        shipments: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getById(id: string) {
    return prisma.edge.findUnique({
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

  async create(data: CreateEdgeInput) {
    return prisma.edge.create({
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

  async update(id: string, data: UpdateEdgeInput) {
    return prisma.edge.update({
      where: { id },
      data,
      include: {
        source: true,
        target: true,
      },
    });
  },

  async delete(id: string) {
    return prisma.edge.delete({
      where: { id },
    });
  },

  async getByNodeId(nodeId: string) {
    return prisma.edge.findMany({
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

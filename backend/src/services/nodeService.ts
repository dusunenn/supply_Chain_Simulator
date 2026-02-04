import { prisma } from '../utils/prisma';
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

export const nodeService = {
  async getAll() {
    return prisma.node.findMany({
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

  async getById(id: string) {
    return prisma.node.findUnique({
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

  async create(data: CreateNodeInput) {
    return prisma.node.create({
      data: {
        type: data.type,
        name: data.name,
        metadata: data.metadata ?? Prisma.JsonNull,
        positionX: data.positionX || 0,
        positionY: data.positionY || 0,
      },
    });
  },

  async update(id: string, data: UpdateNodeInput) {
    const updateData: Prisma.NodeUpdateInput = {};
    if (data.type !== undefined) updateData.type = data.type;
    if (data.name !== undefined) updateData.name = data.name;
    if (data.metadata !== undefined) updateData.metadata = data.metadata;
    if (data.positionX !== undefined) updateData.positionX = data.positionX;
    if (data.positionY !== undefined) updateData.positionY = data.positionY;

    return prisma.node.update({
      where: { id },
      data: updateData,
    });
  },

  async delete(id: string) {
    return prisma.node.delete({
      where: { id },
    });
  },

  async getByType(type: NodeType) {
    return prisma.node.findMany({
      where: { type },
      include: {
        inventory: {
          include: { product: true },
        },
      },
    });
  },
};

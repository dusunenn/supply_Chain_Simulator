import { prisma } from '../utils/prisma';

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

export const productService = {
  async getAll() {
    return prisma.product.findMany({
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

  async getById(id: string) {
    return prisma.product.findUnique({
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

  async create(data: CreateProductInput) {
    return prisma.product.create({
      data: {
        name: data.name,
        sku: data.sku,
        unit: data.unit || 'piece',
      },
    });
  },

  async update(id: string, data: UpdateProductInput) {
    return prisma.product.update({
      where: { id },
      data,
    });
  },

  async delete(id: string) {
    return prisma.product.delete({
      where: { id },
    });
  },

  // Recursive CTE to get product tree (BOM explosion)
  async getProductTree(productId: string): Promise<ProductTreeNode[]> {
    const result = await prisma.$queryRaw<ProductTreeNode[]>`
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
  async addBomItem(data: CreateBomItemInput) {
    return prisma.bomItem.create({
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

  async updateBomItem(id: string, quantity: number) {
    return prisma.bomItem.update({
      where: { id },
      data: { quantity },
      include: {
        parentProduct: true,
        childProduct: true,
      },
    });
  },

  async deleteBomItem(id: string) {
    return prisma.bomItem.delete({
      where: { id },
    });
  },

  async getBomItems(productId: string) {
    return prisma.bomItem.findMany({
      where: { parentProductId: productId },
      include: {
        childProduct: true,
      },
    });
  },
};

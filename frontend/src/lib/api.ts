import axios from 'axios';
import type {
  SupplyNode,
  Edge,
  Product,
  BomItem,
  Inventory,
  Shipment,
  ProductTreeNode,
  DashboardStats,
  BottleneckInfo,
  InventorySummary,
  NodeType,
  TransportType,
  ShipmentStatus,
} from '@/types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Nodes API
export const nodesApi = {
  getAll: () => api.get<SupplyNode[]>('/nodes').then((res) => res.data),
  getById: (id: string) => api.get<SupplyNode>(`/nodes/${id}`).then((res) => res.data),
  getByType: (type: NodeType) =>
    api.get<SupplyNode[]>(`/nodes/type/${type}`).then((res) => res.data),
  create: (data: {
    type: NodeType;
    name: string;
    metadata?: Record<string, unknown>;
    positionX?: number;
    positionY?: number;
  }) => api.post<SupplyNode>('/nodes', data).then((res) => res.data),
  update: (
    id: string,
    data: {
      type?: NodeType;
      name?: string;
      metadata?: Record<string, unknown>;
      positionX?: number;
      positionY?: number;
    }
  ) => api.put<SupplyNode>(`/nodes/${id}`, data).then((res) => res.data),
  delete: (id: string) => api.delete(`/nodes/${id}`),
};

// Edges API
export const edgesApi = {
  getAll: () => api.get<Edge[]>('/edges').then((res) => res.data),
  getById: (id: string) => api.get<Edge>(`/edges/${id}`).then((res) => res.data),
  getByNode: (nodeId: string) =>
    api.get<Edge[]>(`/edges/node/${nodeId}`).then((res) => res.data),
  create: (data: {
    sourceId: string;
    targetId: string;
    transportType?: TransportType;
    leadTime?: number;
  }) => api.post<Edge>('/edges', data).then((res) => res.data),
  update: (id: string, data: { transportType?: TransportType; leadTime?: number }) =>
    api.put<Edge>(`/edges/${id}`, data).then((res) => res.data),
  delete: (id: string) => api.delete(`/edges/${id}`),
};

// Products API
export const productsApi = {
  getAll: () => api.get<Product[]>('/products').then((res) => res.data),
  getById: (id: string) => api.get<Product>(`/products/${id}`).then((res) => res.data),
  getTree: (id: string) =>
    api.get<ProductTreeNode[]>(`/products/${id}/tree`).then((res) => res.data),
  getBom: (id: string) => api.get<BomItem[]>(`/products/${id}/bom`).then((res) => res.data),
  create: (data: { name: string; sku: string; unit?: string }) =>
    api.post<Product>('/products', data).then((res) => res.data),
  update: (id: string, data: { name?: string; sku?: string; unit?: string }) =>
    api.put<Product>(`/products/${id}`, data).then((res) => res.data),
  delete: (id: string) => api.delete(`/products/${id}`),
  addBomItem: (data: { parentProductId: string; childProductId: string; quantity: number }) =>
    api.post<BomItem>('/products/bom', data).then((res) => res.data),
  updateBomItem: (id: string, quantity: number) =>
    api.put<BomItem>(`/products/bom/${id}`, { quantity }).then((res) => res.data),
  deleteBomItem: (id: string) => api.delete(`/products/bom/${id}`),
};

// Inventory API
export const inventoryApi = {
  getAll: () => api.get<Inventory[]>('/inventory').then((res) => res.data),
  getByNode: (nodeId: string) =>
    api.get<Inventory[]>(`/inventory/node/${nodeId}`).then((res) => res.data),
  getByProduct: (productId: string) =>
    api.get<Inventory[]>(`/inventory/product/${productId}`).then((res) => res.data),
  getLowStock: (threshold?: number) =>
    api
      .get<Inventory[]>('/inventory/low-stock', { params: { threshold } })
      .then((res) => res.data),
  upsert: (data: { nodeId: string; productId: string; quantity: number }) =>
    api.post<Inventory>('/inventory', data).then((res) => res.data),
  adjust: (data: { nodeId: string; productId: string; delta: number }) =>
    api.post<Inventory>('/inventory/adjust', data).then((res) => res.data),
  transfer: (data: {
    sourceNodeId: string;
    targetNodeId: string;
    productId: string;
    quantity: number;
  }) => api.post<{ success: boolean; quantity: number }>('/inventory/transfer', data).then((res) => res.data),
  delete: (id: string) => api.delete(`/inventory/${id}`),
};

// Shipments API
export const shipmentsApi = {
  getAll: () => api.get<Shipment[]>('/shipments').then((res) => res.data),
  getById: (id: string) => api.get<Shipment>(`/shipments/${id}`).then((res) => res.data),
  getInTransit: () => api.get<Shipment[]>('/shipments/in-transit').then((res) => res.data),
  getByStatus: (status: ShipmentStatus) =>
    api.get<Shipment[]>(`/shipments/status/${status}`).then((res) => res.data),
  getByEdge: (edgeId: string) =>
    api.get<Shipment[]>(`/shipments/edge/${edgeId}`).then((res) => res.data),
  create: (data: { edgeId: string; productId: string; quantity: number }) =>
    api.post<Shipment>('/shipments', data).then((res) => res.data),
  updateStatus: (id: string, status: ShipmentStatus) =>
    api.patch<Shipment>(`/shipments/${id}/status`, { status }).then((res) => res.data),
  delete: (id: string) => api.delete(`/shipments/${id}`),
};

// Analytics API
export const analyticsApi = {
  getDashboard: () =>
    api.get<DashboardStats>('/analytics/dashboard').then((res) => res.data),
  getPaths: () => api.get('/analytics/paths').then((res) => res.data),
  getBottlenecks: () =>
    api.get<BottleneckInfo[]>('/analytics/bottlenecks').then((res) => res.data),
  getInventorySummary: () =>
    api.get<InventorySummary[]>('/analytics/inventory-summary').then((res) => res.data),
  getShipmentTimeline: (days?: number) =>
    api
      .get<Shipment[]>('/analytics/shipment-timeline', { params: { days } })
      .then((res) => res.data),
  calculateLeadTime: (nodeIds: string[]) =>
    api
      .post<{ leadTime: number; unit: string }>('/analytics/lead-time', { nodeIds })
      .then((res) => res.data),
};

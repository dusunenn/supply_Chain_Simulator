export type NodeType = 'SUPPLIER' | 'WAREHOUSE' | 'FACTORY' | 'CUSTOMER';
export type TransportType = 'TRUCK' | 'SHIP' | 'AIR' | 'RAIL';
export type ShipmentStatus = 'PENDING' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';

export interface SupplyNode {
  id: string;
  type: NodeType;
  name: string;
  metadata?: Record<string, unknown>;
  positionX: number;
  positionY: number;
  createdAt: string;
  updatedAt: string;
  outgoingEdges?: Edge[];
  incomingEdges?: Edge[];
  inventory?: Inventory[];
}

export interface Edge {
  id: string;
  sourceId: string;
  targetId: string;
  transportType: TransportType;
  leadTime: number;
  createdAt: string;
  updatedAt: string;
  source?: SupplyNode;
  target?: SupplyNode;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  unit: string;
  createdAt: string;
  updatedAt: string;
  parentBomItems?: BomItem[];
  childBomItems?: BomItem[];
}

export interface BomItem {
  id: string;
  parentProductId: string;
  childProductId: string;
  quantity: number;
  parentProduct?: Product;
  childProduct?: Product;
}

export interface Inventory {
  id: string;
  nodeId: string;
  productId: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
  node?: SupplyNode;
  product?: Product;
}

export interface Shipment {
  id: string;
  edgeId: string;
  productId: string;
  quantity: number;
  status: ShipmentStatus;
  shippedAt?: string;
  createdAt: string;
  updatedAt: string;
  edge?: Edge;
  product?: Product;
}

export interface ProductTreeNode {
  id: string;
  name: string;
  sku: string;
  parent_id: string | null;
  quantity: number;
  level: number;
}

export interface DashboardStats {
  totalNodes: number;
  totalEdges: number;
  totalProducts: number;
  shipmentsInTransit: number;
  shipmentsPending: number;
  shipmentsDelivered: number;
  lowStockAlerts: number;
}

export interface BottleneckInfo {
  id: string;
  name: string;
  type: NodeType;
  incomingCount: number;
  outgoingCount: number;
  totalInventory: number;
  bottleneckScore: number;
}

export interface InventorySummary {
  type: string;
  total_quantity: number;
  product_count: number;
}

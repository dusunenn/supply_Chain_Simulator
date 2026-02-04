import { create } from 'zustand';
import { Node, Edge as ReactFlowEdge } from 'reactflow';
import type { SupplyNode, Edge, NodeType } from '@/types';

interface FlowState {
  nodes: Node[];
  edges: ReactFlowEdge[];
  selectedNode: SupplyNode | null;
  selectedEdge: Edge | null;
  isDarkMode: boolean;
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: ReactFlowEdge[]) => void;
  addNode: (node: Node) => void;
  updateNode: (id: string, data: Partial<Node>) => void;
  removeNode: (id: string) => void;
  addEdge: (edge: ReactFlowEdge) => void;
  removeEdge: (id: string) => void;
  setSelectedNode: (node: SupplyNode | null) => void;
  setSelectedEdge: (edge: Edge | null) => void;
  toggleDarkMode: () => void;
}

export const useFlowStore = create<FlowState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  selectedEdge: null,
  isDarkMode: false,
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  addNode: (node) => set((state) => ({ nodes: [...state.nodes, node] })),
  updateNode: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, ...data } : node
      ),
    })),
  removeNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter(
        (edge) => edge.source !== id && edge.target !== id
      ),
    })),
  addEdge: (edge) => set((state) => ({ edges: [...state.edges, edge] })),
  removeEdge: (id) =>
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== id),
    })),
  setSelectedNode: (node) => set({ selectedNode: node, selectedEdge: null }),
  setSelectedEdge: (edge) => set({ selectedEdge: edge, selectedNode: null }),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));

// Convert API nodes to React Flow nodes
export function toFlowNodes(nodes: SupplyNode[]): Node[] {
  return nodes.map((node) => ({
    id: node.id,
    type: node.type.toLowerCase(),
    position: { x: node.positionX, y: node.positionY },
    data: {
      label: node.name,
      ...node,
    },
  }));
}

// Convert API edges to React Flow edges
export function toFlowEdges(edges: Edge[]): ReactFlowEdge[] {
  return edges.map((edge) => ({
    id: edge.id,
    source: edge.sourceId,
    target: edge.targetId,
    type: 'custom',
    data: {
      transportType: edge.transportType,
      leadTime: edge.leadTime,
    },
  }));
}

// Get default position for new node
export function getDefaultPosition(type: NodeType): { x: number; y: number } {
  const basePositions: Record<NodeType, { x: number; y: number }> = {
    SUPPLIER: { x: 100, y: 100 },
    WAREHOUSE: { x: 300, y: 200 },
    FACTORY: { x: 500, y: 200 },
    CUSTOMER: { x: 700, y: 100 },
  };
  // Add some randomness
  const pos = basePositions[type];
  return {
    x: pos.x + Math.random() * 100,
    y: pos.y + Math.random() * 100,
  };
}

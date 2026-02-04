'use client';

import { useCallback, useEffect, DragEvent } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Connection,
  Node,
  Edge as ReactFlowEdge,
  NodeTypes,
  EdgeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { SupplierNode } from './SupplierNode';
import { WarehouseNode } from './WarehouseNode';
import { FactoryNode } from './FactoryNode';
import { CustomerNode } from './CustomerNode';
import { CustomEdge } from './CustomEdge';
import { NodeToolbar } from './NodeToolbar';
import { NodePanel } from './NodePanel';
import { EdgePanel } from './EdgePanel';

import { useNodes } from '@/hooks/useNodes';
import { useEdges, useCreateEdge } from '@/hooks/useEdges';
import { useCreateNode, useUpdateNode } from '@/hooks/useNodes';
import { useFlowStore, toFlowNodes, toFlowEdges, getDefaultPosition } from '@/lib/store';
import type { NodeType, SupplyNode, Edge } from '@/types';
import { nodeTypeConfig } from '@/lib/utils';

const nodeTypes: NodeTypes = {
  supplier: SupplierNode,
  warehouse: WarehouseNode,
  factory: FactoryNode,
  customer: CustomerNode,
};

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
};

export function FlowEditor() {
  const { data: apiNodes, isLoading: nodesLoading } = useNodes();
  const { data: apiEdges, isLoading: edgesLoading } = useEdges();
  const createNode = useCreateNode();
  const updateNode = useUpdateNode();
  const createEdge = useCreateEdge();

  const { selectedNode, selectedEdge, setSelectedNode, setSelectedEdge } = useFlowStore();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Sync API data with React Flow state
  useEffect(() => {
    if (apiNodes) {
      setNodes(toFlowNodes(apiNodes));
    }
  }, [apiNodes, setNodes]);

  useEffect(() => {
    if (apiEdges) {
      setEdges(toFlowEdges(apiEdges));
    }
  }, [apiEdges, setEdges]);

  const onConnect = useCallback(
    async (connection: Connection) => {
      if (connection.source && connection.target) {
        try {
          await createEdge.mutateAsync({
            sourceId: connection.source,
            targetId: connection.target,
          });
        } catch (error) {
          console.error('Failed to create edge:', error);
        }
      }
    },
    [createEdge]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const apiNode = apiNodes?.find((n) => n.id === node.id);
      if (apiNode) {
        setSelectedNode(apiNode);
      }
    },
    [apiNodes, setSelectedNode]
  );

  const onEdgeClick = useCallback(
    (_: React.MouseEvent, edge: ReactFlowEdge) => {
      const apiEdge = apiEdges?.find((e) => e.id === edge.id);
      if (apiEdge) {
        setSelectedEdge(apiEdge);
      }
    },
    [apiEdges, setSelectedEdge]
  );

  const onNodeDragStop = useCallback(
    async (_: React.MouseEvent, node: Node) => {
      try {
        await updateNode.mutateAsync({
          id: node.id,
          data: {
            positionX: node.position.x,
            positionY: node.position.y,
          },
        });
      } catch (error) {
        console.error('Failed to update node position:', error);
      }
    },
    [updateNode]
  );

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    async (event: DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type) return;

      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      const config = nodeTypeConfig[type];
      try {
        await createNode.mutateAsync({
          type,
          name: `Yeni ${config.label}`,
          positionX: position.x,
          positionY: position.y,
        });
      } catch (error) {
        console.error('Failed to create node:', error);
      }
    },
    [createNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setSelectedEdge(null);
  }, [setSelectedNode, setSelectedEdge]);

  if (nodesLoading || edgesLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="h-full w-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        onNodeDragStop={onNodeDragStop}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultEdgeOptions={{ type: 'custom' }}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
      >
        <Background />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const type = node.type?.toUpperCase() as NodeType;
            return nodeTypeConfig[type]?.color || '#94a3b8';
          }}
        />
      </ReactFlow>
      <NodeToolbar />
      {selectedNode && <NodePanel />}
      {selectedEdge && <EdgePanel />}
    </div>
  );
}

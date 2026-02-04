'use client';

import { memo } from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  EdgeProps,
  getBezierPath,
} from 'reactflow';
import { Truck, Ship, Plane, TrainFront } from 'lucide-react';
import type { TransportType } from '@/types';
import { transportTypeConfig } from '@/lib/utils';

interface CustomEdgeData {
  transportType: TransportType;
  leadTime: number;
}

const transportIcons: Record<TransportType, React.ComponentType<{ className?: string }>> = {
  TRUCK: Truck,
  SHIP: Ship,
  AIR: Plane,
  RAIL: TrainFront,
};

function CustomEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
}: EdgeProps<CustomEdgeData>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const Icon = transportIcons[data?.transportType || 'TRUCK'];
  const config = transportTypeConfig[data?.transportType || 'TRUCK'];

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: selected ? '#3b82f6' : '#94a3b8',
          strokeWidth: selected ? 3 : 2,
        }}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-full shadow-sm border">
            <Icon className="h-3 w-3 text-gray-600" />
            <span className="text-xs text-gray-600">
              {data?.leadTime || 1} gün
            </span>
          </div>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

export const CustomEdge = memo(CustomEdgeComponent);

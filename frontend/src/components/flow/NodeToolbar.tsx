'use client';

import { DragEvent } from 'react';
import { Package, Warehouse, Factory, Users } from 'lucide-react';
import { nodeTypeConfig } from '@/lib/utils';
import type { NodeType } from '@/types';

const nodeTypes: { type: NodeType; icon: React.ComponentType<{ className?: string }> }[] = [
  { type: 'SUPPLIER', icon: Package },
  { type: 'WAREHOUSE', icon: Warehouse },
  { type: 'FACTORY', icon: Factory },
  { type: 'CUSTOMER', icon: Users },
];

export function NodeToolbar() {
  const onDragStart = (event: DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="absolute top-4 left-4 z-10 bg-white rounded-lg shadow-lg p-3 border">
      <p className="text-xs font-medium text-gray-500 mb-2">Düğüm Ekle</p>
      <div className="flex flex-col gap-2">
        {nodeTypes.map(({ type, icon: Icon }) => {
          const config = nodeTypeConfig[type];
          return (
            <div
              key={type}
              draggable
              onDragStart={(e) => onDragStart(e, type)}
              className="flex items-center gap-2 px-3 py-2 rounded-md cursor-grab hover:bg-gray-50 transition-colors"
              style={{ backgroundColor: config.bgColor }}
            >
              <div
                className="p-1.5 rounded-full"
                style={{ backgroundColor: config.color }}
              >
                <Icon className="h-3 w-3 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">
                {config.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Factory } from 'lucide-react';
import { cn } from '@/lib/utils';
import { nodeTypeConfig } from '@/lib/utils';

interface FactoryNodeData {
  label: string;
  id: string;
  inventory?: Array<{ product: { name: string }; quantity: number }>;
}

function FactoryNodeComponent({ data, selected }: NodeProps<FactoryNodeData>) {
  const config = nodeTypeConfig.FACTORY;

  return (
    <div
      className={cn(
        'px-4 py-3 rounded-lg shadow-md border-2 min-w-[150px]',
        selected ? 'border-primary' : 'border-transparent'
      )}
      style={{ backgroundColor: config.bgColor }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3"
        style={{ backgroundColor: config.color }}
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3"
        style={{ backgroundColor: config.color }}
      />
      <div className="flex items-center gap-2">
        <div
          className="p-2 rounded-full"
          style={{ backgroundColor: config.color }}
        >
          <Factory className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500">{config.label}</p>
          <p className="font-semibold text-gray-800">{data.label}</p>
        </div>
      </div>
      {data.inventory && data.inventory.length > 0 && (
        <div className="mt-2 pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            {data.inventory.length} ürün üretimde
          </p>
        </div>
      )}
    </div>
  );
}

export const FactoryNode = memo(FactoryNodeComponent);

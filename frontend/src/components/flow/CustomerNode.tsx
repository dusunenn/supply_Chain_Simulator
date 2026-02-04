'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { nodeTypeConfig } from '@/lib/utils';

interface CustomerNodeData {
  label: string;
  id: string;
}

function CustomerNodeComponent({ data, selected }: NodeProps<CustomerNodeData>) {
  const config = nodeTypeConfig.CUSTOMER;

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
      <div className="flex items-center gap-2">
        <div
          className="p-2 rounded-full"
          style={{ backgroundColor: config.color }}
        >
          <Users className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-medium text-gray-500">{config.label}</p>
          <p className="font-semibold text-gray-800">{data.label}</p>
        </div>
      </div>
    </div>
  );
}

export const CustomerNode = memo(CustomerNodeComponent);

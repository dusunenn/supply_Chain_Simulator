'use client';

import { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { useFlowStore } from '@/lib/store';
import { useUpdateNode, useDeleteNode } from '@/hooks/useNodes';
import { nodeTypeConfig } from '@/lib/utils';
import type { NodeType, SupplyNode } from '@/types';

export function NodePanel() {
  const { selectedNode, setSelectedNode } = useFlowStore();
  const updateNode = useUpdateNode();
  const deleteNode = useDeleteNode();

  const [name, setName] = useState('');
  const [type, setType] = useState<NodeType>('SUPPLIER');

  useEffect(() => {
    if (selectedNode) {
      setName(selectedNode.name);
      setType(selectedNode.type);
    }
  }, [selectedNode]);

  if (!selectedNode) return null;

  const handleSave = async () => {
    await updateNode.mutateAsync({
      id: selectedNode.id,
      data: { name, type },
    });
    setSelectedNode(null);
  };

  const handleDelete = async () => {
    await deleteNode.mutateAsync(selectedNode.id);
    setSelectedNode(null);
  };

  const config = nodeTypeConfig[selectedNode.type];

  return (
    <div className="absolute top-4 right-4 z-10 w-80 bg-white rounded-lg shadow-lg border">
      <div
        className="flex items-center justify-between p-4 border-b"
        style={{ backgroundColor: config.bgColor }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: config.color }}
          />
          <h3 className="font-semibold text-gray-800">{config.label}</h3>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSelectedNode(null)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="p-4 space-y-4">
        <Input
          label="Düğüm Adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Düğüm adını girin"
        />
        <div className="space-y-1">
          <label className="text-sm font-medium">Düğüm Tipi</label>
          <Select value={type} onValueChange={(v) => setType(v as NodeType)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(nodeTypeConfig).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {selectedNode.inventory && selectedNode.inventory.length > 0 && (
          <div className="space-y-1">
            <label className="text-sm font-medium">Envanter</label>
            <div className="max-h-32 overflow-y-auto space-y-1">
              {selectedNode.inventory.map((inv) => (
                <div
                  key={inv.id}
                  className="flex justify-between text-sm bg-gray-50 px-2 py-1 rounded"
                >
                  <span>{inv.product?.name}</span>
                  <span className="font-medium">{inv.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleDelete}
            isLoading={deleteNode.isPending}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Sil
          </Button>
          <Button
            className="flex-1"
            onClick={handleSave}
            isLoading={updateNode.isPending}
          >
            Kaydet
          </Button>
        </div>
      </div>
    </div>
  );
}

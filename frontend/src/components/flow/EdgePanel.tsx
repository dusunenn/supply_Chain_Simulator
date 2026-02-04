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
import { useUpdateEdge, useDeleteEdge } from '@/hooks/useEdges';
import { transportTypeConfig } from '@/lib/utils';
import type { TransportType } from '@/types';

export function EdgePanel() {
  const { selectedEdge, setSelectedEdge } = useFlowStore();
  const updateEdge = useUpdateEdge();
  const deleteEdge = useDeleteEdge();

  const [transportType, setTransportType] = useState<TransportType>('TRUCK');
  const [leadTime, setLeadTime] = useState(1);

  useEffect(() => {
    if (selectedEdge) {
      setTransportType(selectedEdge.transportType);
      setLeadTime(selectedEdge.leadTime);
    }
  }, [selectedEdge]);

  if (!selectedEdge) return null;

  const handleSave = async () => {
    await updateEdge.mutateAsync({
      id: selectedEdge.id,
      data: { transportType, leadTime },
    });
    setSelectedEdge(null);
  };

  const handleDelete = async () => {
    await deleteEdge.mutateAsync(selectedEdge.id);
    setSelectedEdge(null);
  };

  return (
    <div className="absolute top-4 right-4 z-10 w-80 bg-white rounded-lg shadow-lg border">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold">Bağlantı Düzenle</h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSelectedEdge(null)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="p-4 space-y-4">
        <div className="text-sm text-gray-600">
          <p>
            <span className="font-medium">Kaynak:</span>{' '}
            {selectedEdge.source?.name || 'Bilinmiyor'}
          </p>
          <p>
            <span className="font-medium">Hedef:</span>{' '}
            {selectedEdge.target?.name || 'Bilinmiyor'}
          </p>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Taşıma Tipi</label>
          <Select
            value={transportType}
            onValueChange={(v) => setTransportType(v as TransportType)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(transportTypeConfig).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Input
          label="Teslim Süresi (gün)"
          type="number"
          min={1}
          value={leadTime}
          onChange={(e) => setLeadTime(parseInt(e.target.value) || 1)}
        />
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleDelete}
            isLoading={deleteEdge.isPending}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Sil
          </Button>
          <Button
            className="flex-1"
            onClick={handleSave}
            isLoading={updateEdge.isPending}
          >
            Kaydet
          </Button>
        </div>
      </div>
    </div>
  );
}

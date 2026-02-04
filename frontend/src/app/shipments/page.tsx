'use client';

import { useState } from 'react';
import { Plus, Truck, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/Dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import {
  useShipments,
  useCreateShipment,
  useUpdateShipmentStatus,
} from '@/hooks/useShipments';
import { useEdges } from '@/hooks/useEdges';
import { useProducts } from '@/hooks/useProducts';
import { shipmentStatusConfig, transportTypeConfig, formatDateTime } from '@/lib/utils';
import type { ShipmentStatus } from '@/types';

export default function ShipmentsPage() {
  const { data: shipments, isLoading } = useShipments();
  const { data: edges } = useEdges();
  const { data: products } = useProducts();
  const createShipment = useCreateShipment();
  const updateStatus = useUpdateShipmentStatus();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const [newShipment, setNewShipment] = useState({
    edgeId: '',
    productId: '',
    quantity: 1,
  });

  const handleCreateShipment = async () => {
    await createShipment.mutateAsync(newShipment);
    setNewShipment({ edgeId: '', productId: '', quantity: 1 });
    setIsCreateOpen(false);
  };

  const handleUpdateStatus = async (id: string, status: ShipmentStatus) => {
    await updateStatus.mutateAsync({ id, status });
  };

  const filteredShipments = shipments?.filter((shipment) => {
    const matchesSearch =
      shipment.product?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.edge?.source?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.edge?.target?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === 'all' || shipment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getNextStatus = (current: ShipmentStatus): ShipmentStatus | null => {
    switch (current) {
      case 'PENDING':
        return 'IN_TRANSIT';
      case 'IN_TRANSIT':
        return 'DELIVERED';
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Sevkiyat Yönetimi</h1>
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Yeni Sevkiyat
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Ürün veya düğüm ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Durum filtrele" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tüm Durumlar</SelectItem>
            {Object.entries(shipmentStatusConfig).map(([key, config]) => (
              <SelectItem key={key} value={key}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Shipments List */}
      <div className="space-y-4">
        {filteredShipments && filteredShipments.length > 0 ? (
          filteredShipments.map((shipment) => {
            const statusConfig = shipmentStatusConfig[shipment.status];
            const transportConfig =
              transportTypeConfig[shipment.edge?.transportType || 'TRUCK'];
            const nextStatus = getNextStatus(shipment.status);

            return (
              <Card key={shipment.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="p-3 rounded-full"
                        style={{ backgroundColor: statusConfig.bgColor }}
                      >
                        <Truck
                          className="h-5 w-5"
                          style={{ color: statusConfig.color }}
                        />
                      </div>
                      <div>
                        <p className="font-semibold">{shipment.product?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {shipment.edge?.source?.name} → {shipment.edge?.target?.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline">{transportConfig.label}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {shipment.edge?.leadTime} gün
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-lg">{shipment.quantity}</p>
                        <p className="text-xs text-muted-foreground">
                          {shipment.product?.unit}
                        </p>
                      </div>
                      <Badge
                        style={{
                          backgroundColor: statusConfig.bgColor,
                          color: statusConfig.color,
                        }}
                      >
                        {statusConfig.label}
                      </Badge>
                      {nextStatus && (
                        <Button
                          size="sm"
                          onClick={() => handleUpdateStatus(shipment.id, nextStatus)}
                          isLoading={updateStatus.isPending}
                        >
                          {nextStatus === 'IN_TRANSIT' ? 'Gönder' : 'Teslim Et'}
                        </Button>
                      )}
                      {shipment.status === 'PENDING' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleUpdateStatus(shipment.id, 'CANCELLED')}
                        >
                          İptal
                        </Button>
                      )}
                    </div>
                  </div>
                  {shipment.shippedAt && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Gönderim: {formatDateTime(shipment.shippedAt)}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Card>
            <CardContent className="py-12">
              <p className="text-muted-foreground text-center">
                Sevkiyat bulunamadı
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Create Shipment Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Yeni Sevkiyat</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Rota</label>
              <Select
                value={newShipment.edgeId}
                onValueChange={(v) =>
                  setNewShipment({ ...newShipment, edgeId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Rota seçin" />
                </SelectTrigger>
                <SelectContent>
                  {edges?.map((edge) => (
                    <SelectItem key={edge.id} value={edge.id}>
                      {edge.source?.name} → {edge.target?.name} (
                      {transportTypeConfig[edge.transportType].label})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Ürün</label>
              <Select
                value={newShipment.productId}
                onValueChange={(v) =>
                  setNewShipment({ ...newShipment, productId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Ürün seçin" />
                </SelectTrigger>
                <SelectContent>
                  {products?.map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      {product.name} ({product.sku})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              label="Miktar"
              type="number"
              min={1}
              value={newShipment.quantity}
              onChange={(e) =>
                setNewShipment({
                  ...newShipment,
                  quantity: parseInt(e.target.value) || 1,
                })
              }
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              İptal
            </Button>
            <Button
              onClick={handleCreateShipment}
              isLoading={createShipment.isPending}
            >
              Oluştur
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

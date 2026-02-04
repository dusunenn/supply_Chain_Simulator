'use client';

import {
  GitBranch,
  Package,
  Warehouse,
  Truck,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useDashboardStats, useBottlenecks, useInventorySummary } from '@/hooks/useAnalytics';
import { useLowStock } from '@/hooks/useInventory';
import { useShipmentsInTransit } from '@/hooks/useShipments';
import { nodeTypeConfig, shipmentStatusConfig, formatDateTime } from '@/lib/utils';

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: bottlenecks } = useBottlenecks();
  const { data: inventorySummary } = useInventorySummary();
  const { data: lowStock } = useLowStock(10);
  const { data: inTransit } = useShipmentsInTransit();

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Toplam Düğüm
            </CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalNodes || 0}</div>
            <p className="text-xs text-muted-foreground">
              {stats?.totalEdges || 0} bağlantı
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ürünler
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalProducts || 0}</div>
            <p className="text-xs text-muted-foreground">Kayıtlı ürün</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Yoldaki Sevkiyat
            </CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.shipmentsInTransit || 0}</div>
            <p className="text-xs text-muted-foreground">
              {stats?.shipmentsPending || 0} beklemede
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Stok Uyarıları
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {stats?.lowStockAlerts || 0}
            </div>
            <p className="text-xs text-muted-foreground">Düşük stok uyarısı</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Düşük Stok Uyarıları
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lowStock && lowStock.length > 0 ? (
              <div className="space-y-3">
                {lowStock.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{item.product?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.node?.name}
                      </p>
                    </div>
                    <Badge variant="warning">{item.quantity} adet</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                Düşük stok uyarısı yok
              </p>
            )}
          </CardContent>
        </Card>

        {/* In Transit Shipments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-blue-500" />
              Yoldaki Sevkiyatlar
            </CardTitle>
          </CardHeader>
          <CardContent>
            {inTransit && inTransit.length > 0 ? (
              <div className="space-y-3">
                {inTransit.slice(0, 5).map((shipment) => (
                  <div
                    key={shipment.id}
                    className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{shipment.product?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {shipment.edge?.source?.name} → {shipment.edge?.target?.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="info">{shipment.quantity} adet</Badge>
                      {shipment.shippedAt && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDateTime(shipment.shippedAt)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                Yolda sevkiyat yok
              </p>
            )}
          </CardContent>
        </Card>

        {/* Inventory Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Warehouse className="h-5 w-5 text-blue-500" />
              Envanter Özeti
            </CardTitle>
          </CardHeader>
          <CardContent>
            {inventorySummary && inventorySummary.length > 0 ? (
              <div className="space-y-3">
                {inventorySummary.map((summary) => {
                  const config = nodeTypeConfig[summary.type as keyof typeof nodeTypeConfig];
                  return (
                    <div
                      key={summary.type}
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ backgroundColor: config?.bgColor || '#f3f4f6' }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: config?.color || '#6b7280' }}
                        />
                        <span className="font-medium">{config?.label || summary.type}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{summary.total_quantity}</p>
                        <p className="text-xs text-muted-foreground">
                          {summary.product_count} ürün
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                Envanter verisi yok
              </p>
            )}
          </CardContent>
        </Card>

        {/* Bottlenecks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              Potansiyel Darboğazlar
            </CardTitle>
          </CardHeader>
          <CardContent>
            {bottlenecks && bottlenecks.length > 0 ? (
              <div className="space-y-3">
                {bottlenecks.slice(0, 5).map((node) => {
                  const config = nodeTypeConfig[node.type];
                  return (
                    <div
                      key={node.id}
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ backgroundColor: config?.bgColor || '#f3f4f6' }}
                    >
                      <div>
                        <p className="font-medium">{node.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Giriş: {node.incomingCount} / Çıkış: {node.outgoingCount}
                        </p>
                      </div>
                      <Badge
                        variant={node.bottleneckScore > 2 ? 'destructive' : 'secondary'}
                      >
                        Skor: {node.bottleneckScore.toFixed(1)}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                Darboğaz tespit edilmedi
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

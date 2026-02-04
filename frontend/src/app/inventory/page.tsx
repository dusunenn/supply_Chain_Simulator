'use client';

import { useState } from 'react';
import { Plus, ArrowRightLeft, Search } from 'lucide-react';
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
  useInventory,
  useUpsertInventory,
  useTransferInventory,
} from '@/hooks/useInventory';
import { useNodes } from '@/hooks/useNodes';
import { useProducts } from '@/hooks/useProducts';
import { nodeTypeConfig } from '@/lib/utils';
import type { Inventory, NodeType } from '@/types';

export default function InventoryPage() {
  const { data: inventory, isLoading } = useInventory();
  const { data: nodes } = useNodes();
  const { data: products } = useProducts();
  const upsertInventory = useUpsertInventory();
  const transferInventory = useTransferInventory();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterNode, setFilterNode] = useState<string>('all');

  const [newInventory, setNewInventory] = useState({
    nodeId: '',
    productId: '',
    quantity: 0,
  });

  const [transfer, setTransfer] = useState({
    sourceNodeId: '',
    targetNodeId: '',
    productId: '',
    quantity: 1,
  });

  const handleAddInventory = async () => {
    await upsertInventory.mutateAsync(newInventory);
    setNewInventory({ nodeId: '', productId: '', quantity: 0 });
    setIsAddOpen(false);
  };

  const handleTransfer = async () => {
    await transferInventory.mutateAsync(transfer);
    setTransfer({ sourceNodeId: '', targetNodeId: '', productId: '', quantity: 1 });
    setIsTransferOpen(false);
  };

  const filteredInventory = inventory?.filter((item) => {
    const matchesSearch =
      item.product?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.node?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNode = filterNode === 'all' || item.nodeId === filterNode;
    return matchesSearch && matchesNode;
  });

  // Group by node
  const groupedByNode = filteredInventory?.reduce((acc, item) => {
    const nodeId = item.nodeId;
    if (!acc[nodeId]) {
      acc[nodeId] = {
        node: item.node,
        items: [] as Inventory[],
      };
    }
    acc[nodeId].items.push(item);
    return acc;
  }, {} as Record<string, { node: Inventory['node']; items: Inventory[] }>);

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
        <h1 className="text-3xl font-bold">Envanter Yönetimi</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsTransferOpen(true)}>
            <ArrowRightLeft className="h-4 w-4 mr-2" />
            Transfer
          </Button>
          <Button onClick={() => setIsAddOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Stok Ekle
          </Button>
        </div>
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
        <Select value={filterNode} onValueChange={setFilterNode}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Düğüm filtrele" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tüm Düğümler</SelectItem>
            {nodes?.map((node) => (
              <SelectItem key={node.id} value={node.id}>
                {node.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Inventory by Node */}
      <div className="space-y-6">
        {groupedByNode && Object.entries(groupedByNode).length > 0 ? (
          Object.entries(groupedByNode).map(([nodeId, { node, items }]) => {
            const nodeType = (node?.type || 'WAREHOUSE') as NodeType;
            const config = nodeTypeConfig[nodeType];
            return (
              <Card key={nodeId}>
                <CardHeader
                  className="pb-3"
                  style={{ backgroundColor: config.bgColor }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: config.color }}
                    />
                    <CardTitle className="text-lg">
                      {node?.name || 'Bilinmeyen'}
                    </CardTitle>
                    <Badge variant="secondary">{config.label}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{item.product?.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.product?.unit}
                          </p>
                        </div>
                        <Badge
                          variant={item.quantity <= 10 ? 'warning' : 'default'}
                        >
                          {item.quantity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Card>
            <CardContent className="py-12">
              <p className="text-muted-foreground text-center">
                Envanter verisi bulunamadı
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add Inventory Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Stok Ekle</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Düğüm</label>
              <Select
                value={newInventory.nodeId}
                onValueChange={(v) =>
                  setNewInventory({ ...newInventory, nodeId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Düğüm seçin" />
                </SelectTrigger>
                <SelectContent>
                  {nodes?.map((node) => (
                    <SelectItem key={node.id} value={node.id}>
                      {node.name} ({nodeTypeConfig[node.type].label})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Ürün</label>
              <Select
                value={newInventory.productId}
                onValueChange={(v) =>
                  setNewInventory({ ...newInventory, productId: v })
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
              min={0}
              value={newInventory.quantity}
              onChange={(e) =>
                setNewInventory({
                  ...newInventory,
                  quantity: parseInt(e.target.value) || 0,
                })
              }
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>
              İptal
            </Button>
            <Button
              onClick={handleAddInventory}
              isLoading={upsertInventory.isPending}
            >
              Ekle
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Transfer Dialog */}
      <Dialog open={isTransferOpen} onOpenChange={setIsTransferOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Stok Transferi</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Kaynak Düğüm</label>
              <Select
                value={transfer.sourceNodeId}
                onValueChange={(v) =>
                  setTransfer({ ...transfer, sourceNodeId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Kaynak seçin" />
                </SelectTrigger>
                <SelectContent>
                  {nodes?.map((node) => (
                    <SelectItem key={node.id} value={node.id}>
                      {node.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Hedef Düğüm</label>
              <Select
                value={transfer.targetNodeId}
                onValueChange={(v) =>
                  setTransfer({ ...transfer, targetNodeId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Hedef seçin" />
                </SelectTrigger>
                <SelectContent>
                  {nodes
                    ?.filter((n) => n.id !== transfer.sourceNodeId)
                    .map((node) => (
                      <SelectItem key={node.id} value={node.id}>
                        {node.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Ürün</label>
              <Select
                value={transfer.productId}
                onValueChange={(v) =>
                  setTransfer({ ...transfer, productId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Ürün seçin" />
                </SelectTrigger>
                <SelectContent>
                  {products?.map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      {product.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              label="Miktar"
              type="number"
              min={1}
              value={transfer.quantity}
              onChange={(e) =>
                setTransfer({
                  ...transfer,
                  quantity: parseInt(e.target.value) || 1,
                })
              }
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTransferOpen(false)}>
              İptal
            </Button>
            <Button
              onClick={handleTransfer}
              isLoading={transferInventory.isPending}
            >
              Transfer Et
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

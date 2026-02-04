'use client';

import { useState } from 'react';
import { Plus, ChevronRight, Trash2, Edit } from 'lucide-react';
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
  useProducts,
  useProductTree,
  useCreateProduct,
  useDeleteProduct,
  useAddBomItem,
  useDeleteBomItem,
} from '@/hooks/useProducts';
import type { Product, ProductTreeNode } from '@/types';

export default function ProductsPage() {
  const { data: products, isLoading } = useProducts();
  const createProduct = useCreateProduct();
  const deleteProduct = useDeleteProduct();
  const addBomItem = useAddBomItem();
  const deleteBomItem = useDeleteBomItem();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isBomOpen, setIsBomOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', sku: '', unit: 'adet' });
  const [newBomItem, setNewBomItem] = useState({ childProductId: '', quantity: 1 });

  const { data: productTree } = useProductTree(selectedProduct?.id || '');

  const handleCreateProduct = async () => {
    await createProduct.mutateAsync(newProduct);
    setNewProduct({ name: '', sku: '', unit: 'adet' });
    setIsCreateOpen(false);
  };

  const handleDeleteProduct = async (id: string) => {
    await deleteProduct.mutateAsync(id);
    if (selectedProduct?.id === id) {
      setSelectedProduct(null);
    }
  };

  const handleAddBomItem = async () => {
    if (selectedProduct) {
      await addBomItem.mutateAsync({
        parentProductId: selectedProduct.id,
        childProductId: newBomItem.childProductId,
        quantity: newBomItem.quantity,
      });
      setNewBomItem({ childProductId: '', quantity: 1 });
      setIsBomOpen(false);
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
        <h1 className="text-3xl font-bold">Ürün Yönetimi</h1>
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Yeni Ürün
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product List */}
        <Card>
          <CardHeader>
            <CardTitle>Ürünler</CardTitle>
          </CardHeader>
          <CardContent>
            {products && products.length > 0 ? (
              <div className="space-y-2">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'bg-primary/10 border border-primary'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        SKU: {product.sku} | Birim: {product.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {product.parentBomItems && product.parentBomItems.length > 0 && (
                        <Badge variant="secondary">
                          {product.parentBomItems.length} bileşen
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProduct(product.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Henüz ürün eklenmemiş
              </p>
            )}
          </CardContent>
        </Card>

        {/* Product Tree / BOM */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>
              {selectedProduct ? `${selectedProduct.name} - Ürün Ağacı` : 'Ürün Ağacı'}
            </CardTitle>
            {selectedProduct && (
              <Button size="sm" onClick={() => setIsBomOpen(true)}>
                <Plus className="h-4 w-4 mr-1" />
                Bileşen Ekle
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {selectedProduct && productTree ? (
              <div className="space-y-2">
                {productTree.map((node: ProductTreeNode, index: number) => (
                  <div
                    key={`${node.id}-${index}`}
                    className="flex items-center gap-2 p-2 rounded-lg bg-gray-50"
                    style={{ marginLeft: node.level * 20 }}
                  >
                    {node.level > 0 && (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{node.name}</p>
                      <p className="text-xs text-muted-foreground">SKU: {node.sku}</p>
                    </div>
                    {node.level > 0 && (
                      <Badge variant="outline">x{node.quantity}</Badge>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                {selectedProduct
                  ? 'Bu ürünün bileşeni yok'
                  : 'Bir ürün seçin'}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Create Product Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Yeni Ürün Oluştur</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Input
              label="Ürün Adı"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              placeholder="Ürün adını girin"
            />
            <Input
              label="SKU"
              value={newProduct.sku}
              onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
              placeholder="Stok kodu girin"
            />
            <Input
              label="Birim"
              value={newProduct.unit}
              onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
              placeholder="adet, kg, lt..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              İptal
            </Button>
            <Button onClick={handleCreateProduct} isLoading={createProduct.isPending}>
              Oluştur
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add BOM Item Dialog */}
      <Dialog open={isBomOpen} onOpenChange={setIsBomOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bileşen Ekle</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Alt Ürün</label>
              <Select
                value={newBomItem.childProductId}
                onValueChange={(v) =>
                  setNewBomItem({ ...newBomItem, childProductId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Ürün seçin" />
                </SelectTrigger>
                <SelectContent>
                  {products
                    ?.filter((p) => p.id !== selectedProduct?.id)
                    .map((product) => (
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
              value={newBomItem.quantity}
              onChange={(e) =>
                setNewBomItem({
                  ...newBomItem,
                  quantity: parseInt(e.target.value) || 1,
                })
              }
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBomOpen(false)}>
              İptal
            </Button>
            <Button onClick={handleAddBomItem} isLoading={addBomItem.isPending}>
              Ekle
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

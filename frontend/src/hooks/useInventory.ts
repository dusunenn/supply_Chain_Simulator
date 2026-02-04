import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inventoryApi } from '@/lib/api';

export function useInventory() {
  return useQuery({
    queryKey: ['inventory'],
    queryFn: inventoryApi.getAll,
  });
}

export function useInventoryByNode(nodeId: string) {
  return useQuery({
    queryKey: ['inventory', 'node', nodeId],
    queryFn: () => inventoryApi.getByNode(nodeId),
    enabled: !!nodeId,
  });
}

export function useInventoryByProduct(productId: string) {
  return useQuery({
    queryKey: ['inventory', 'product', productId],
    queryFn: () => inventoryApi.getByProduct(productId),
    enabled: !!productId,
  });
}

export function useLowStock(threshold?: number) {
  return useQuery({
    queryKey: ['inventory', 'low-stock', threshold],
    queryFn: () => inventoryApi.getLowStock(threshold),
  });
}

export function useUpsertInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: inventoryApi.upsert,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useAdjustInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: inventoryApi.adjust,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useTransferInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: inventoryApi.transfer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useDeleteInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: inventoryApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

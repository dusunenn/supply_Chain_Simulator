import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { shipmentsApi } from '@/lib/api';
import type { ShipmentStatus } from '@/types';

export function useShipments() {
  return useQuery({
    queryKey: ['shipments'],
    queryFn: shipmentsApi.getAll,
  });
}

export function useShipment(id: string) {
  return useQuery({
    queryKey: ['shipments', id],
    queryFn: () => shipmentsApi.getById(id),
    enabled: !!id,
  });
}

export function useShipmentsInTransit() {
  return useQuery({
    queryKey: ['shipments', 'in-transit'],
    queryFn: shipmentsApi.getInTransit,
  });
}

export function useShipmentsByStatus(status: ShipmentStatus) {
  return useQuery({
    queryKey: ['shipments', 'status', status],
    queryFn: () => shipmentsApi.getByStatus(status),
  });
}

export function useShipmentsByEdge(edgeId: string) {
  return useQuery({
    queryKey: ['shipments', 'edge', edgeId],
    queryFn: () => shipmentsApi.getByEdge(edgeId),
    enabled: !!edgeId,
  });
}

export function useCreateShipment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: shipmentsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useUpdateShipmentStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ShipmentStatus }) =>
      shipmentsApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useDeleteShipment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: shipmentsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { edgesApi } from '@/lib/api';

export function useEdges() {
  return useQuery({
    queryKey: ['edges'],
    queryFn: edgesApi.getAll,
  });
}

export function useEdge(id: string) {
  return useQuery({
    queryKey: ['edges', id],
    queryFn: () => edgesApi.getById(id),
    enabled: !!id,
  });
}

export function useEdgesByNode(nodeId: string) {
  return useQuery({
    queryKey: ['edges', 'node', nodeId],
    queryFn: () => edgesApi.getByNode(nodeId),
    enabled: !!nodeId,
  });
}

export function useCreateEdge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: edgesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['edges'] });
    },
  });
}

export function useUpdateEdge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof edgesApi.update>[1] }) =>
      edgesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['edges'] });
    },
  });
}

export function useDeleteEdge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: edgesApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['edges'] });
    },
  });
}

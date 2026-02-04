import { useQuery, useMutation } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['analytics', 'dashboard'],
    queryFn: analyticsApi.getDashboard,
  });
}

export function useSupplyChainPaths() {
  return useQuery({
    queryKey: ['analytics', 'paths'],
    queryFn: analyticsApi.getPaths,
  });
}

export function useBottlenecks() {
  return useQuery({
    queryKey: ['analytics', 'bottlenecks'],
    queryFn: analyticsApi.getBottlenecks,
  });
}

export function useInventorySummary() {
  return useQuery({
    queryKey: ['analytics', 'inventory-summary'],
    queryFn: analyticsApi.getInventorySummary,
  });
}

export function useShipmentTimeline(days?: number) {
  return useQuery({
    queryKey: ['analytics', 'shipment-timeline', days],
    queryFn: () => analyticsApi.getShipmentTimeline(days),
  });
}

export function useCalculateLeadTime() {
  return useMutation({
    mutationFn: analyticsApi.calculateLeadTime,
  });
}

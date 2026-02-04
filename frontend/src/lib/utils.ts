import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { NodeType, TransportType, ShipmentStatus } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const nodeTypeConfig: Record<
  NodeType,
  { label: string; color: string; bgColor: string; icon: string }
> = {
  SUPPLIER: {
    label: 'Tedarikçi',
    color: '#10b981',
    bgColor: '#d1fae5',
    icon: 'Package',
  },
  WAREHOUSE: {
    label: 'Depo',
    color: '#3b82f6',
    bgColor: '#dbeafe',
    icon: 'Warehouse',
  },
  FACTORY: {
    label: 'Fabrika',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    icon: 'Factory',
  },
  CUSTOMER: {
    label: 'Müşteri',
    color: '#8b5cf6',
    bgColor: '#ede9fe',
    icon: 'Users',
  },
};

export const transportTypeConfig: Record<TransportType, { label: string; icon: string }> = {
  TRUCK: { label: 'Kamyon', icon: 'Truck' },
  SHIP: { label: 'Gemi', icon: 'Ship' },
  AIR: { label: 'Hava', icon: 'Plane' },
  RAIL: { label: 'Tren', icon: 'Train' },
};

export const shipmentStatusConfig: Record<
  ShipmentStatus,
  { label: string; color: string; bgColor: string }
> = {
  PENDING: { label: 'Beklemede', color: '#f59e0b', bgColor: '#fef3c7' },
  IN_TRANSIT: { label: 'Yolda', color: '#3b82f6', bgColor: '#dbeafe' },
  DELIVERED: { label: 'Teslim Edildi', color: '#10b981', bgColor: '#d1fae5' },
  CANCELLED: { label: 'İptal', color: '#ef4444', bgColor: '#fee2e2' },
};

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleString('tr-TR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

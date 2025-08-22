import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toLocaleString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function getFullName(firstName: string, lastName: string, middleName?: string): string {
  return middleName 
    ? `${firstName} ${middleName} ${lastName}`
    : `${firstName} ${lastName}`;
}

export function getCertificateTypeLabel(type: string): string {
  const labels = {
    clearance: 'Barangay Clearance',
    residency: 'Certificate of Residency',
    indigency: 'Certificate of Indigency',
    goodMoral: 'Certificate of Good Moral Character',
    business: 'Business Certificate',
    noObjection: 'Certificate of No Objection'
  };
  return labels[type as keyof typeof labels] || type;
}

export function getStatusColor(status: string): string {
  const colors = {
    pending: 'text-yellow-600 bg-yellow-100',
    processing: 'text-blue-600 bg-blue-100',
    ready: 'text-green-600 bg-green-100',
    completed: 'text-gray-600 bg-gray-100',
    cancelled: 'text-red-600 bg-red-100'
  };
  return colors[status as keyof typeof colors] || 'text-gray-600 bg-gray-100';
}
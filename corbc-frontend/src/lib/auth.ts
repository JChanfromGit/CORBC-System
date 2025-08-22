import { User } from '@/types';

export const AUTH_TOKEN_KEY = 'corbc_auth_token';

export function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }
}

export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }
  return null;
}

export function removeAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

export function getUserRole(user: User | null): string | null {
  return user?.role || null;
}

export function canAccessAdminRoutes(user: User | null): boolean {
  return user?.role === 'admin';
}

export function canAccessPersonnelRoutes(user: User | null): boolean {
  return user?.role === 'personnel' || user?.role === 'admin';
}

export function canAccessResidentRoutes(user: User | null): boolean {
  return user?.role === 'resident' || user?.role === 'personnel' || user?.role === 'admin';
}
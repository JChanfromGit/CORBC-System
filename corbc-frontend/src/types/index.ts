export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  role: 'admin' | 'personnel' | 'resident';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Resident extends User {
  role: 'resident';
  voterMatch: {
    isVerified: boolean;
    voterId?: string;
  };
  barangayId: string;
}

export interface BarangayPersonnel extends User {
  role: 'personnel';
  position: string;
  barangayId: string;
}

export interface SystemAdmin extends User {
  role: 'admin';
}


export interface Barangay {
  id: string;
  name: string;
  address: string;
  city: string;
  province: string;
  captain: string;
  contactNumber: string;
  isActive: boolean;
}

// Voter Types
export interface Voter {
  id: string;
  voterNumber: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  barangayId: string;
  precintNumber: string;
  address: string;
  createdAt: string;
}


export type CertificateType = 'clearance' | 'residency' | 'indigency' | 'goodMoral' | 'business' | 'noObjection';
export type CertificateStatus = 'pending' | 'processing' | 'ready' | 'completed' | 'cancelled';

export interface Certificate {
  id: string;
  residentId: string;
  barangayId: string;
  certificateType: CertificateType;
  purpose: string;
  additionalInfo: Record<string, any>;
  status: CertificateStatus;
  requestDate: string;
  processedDate?: string;
  completedDate?: string;
  processedBy?: string;
  queueNumber?: number;
  documents: string[];
  fee: number;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}


export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'status_update' | 'general' | 'reminder';
  isRead: boolean;
  createdAt: string;
}


export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  barangayId: string;
}


export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
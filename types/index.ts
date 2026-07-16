export type UserStatus = 'verified' | 'pending' | 'unverified';
export type PaymentStatus = 'a_jour' | 'en_retard' | 'penalise' | 'bloque';
export type TontineStatus = 'active' | 'completed' | 'paused';
export type TontineTheme = 'epargne' | 'business' | 'famille' | 'education';
export type NotificationType = 'payment' | 'tour' | 'admin' | 'system';
export type ScoreTier = 'excellent' | 'fiable' | 'acceptable' | 'risque' | 'bloque';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  score: number;
  scoreTier: ScoreTier;
  status: UserStatus;
  createdAt: string;
  isVerified: boolean;
}

export interface Tontine {
  id: string;
  name: string;
  description: string;
  amount: number;
  currency: 'FCFA' | 'CDF';
  frequency: 'weekly' | 'biweekly' | 'monthly';
  theme: TontineTheme;
  status: TontineStatus;
  memberCount: number;
  maxMembers: number;
  currentTour: number;
  totalTours: number;
  adminId: string;
  createdAt: string;
  nextPayoutDate: string;
  code: string;
}

export interface Member {
  id: string;
  userId: string;
  tontineId: string;
  name: string;
  avatar?: string;
  score: number;
  paymentStatus: PaymentStatus;
  rotationPosition: number;
  joinedAt: string;
  isPayoutReceived: boolean;
}

export interface Tour {
  id: string;
  tontineId: string;
  tourNumber: number;
  beneficiaryId: string;
  beneficiaryName: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'scheduled' | 'in_progress' | 'completed';
  amount: number;
  currency: 'FCFA' | 'CDF';
}

export interface Cotisation {
  id: string;
  tontineId: string;
  userId: string;
  userName: string;
  tourId: string;
  amount: number;
  currency: 'FCFA' | 'CDF';
  status: PaymentStatus;
  paidAt?: string;
  dueDate: string;
  method?: 'mobile_money' | 'cash' | 'bank';
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  data?: Record<string, any>;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

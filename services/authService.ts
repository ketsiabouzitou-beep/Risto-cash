import { User } from '../types';
import { mockUsers, getCurrentUser } from '../mocks/users';
import { simulateNetworkRequest } from './delay';

export interface LoginCredentials {
  phone: string;
  password: string;
}

export interface SignupData {
  name: string;
  phone: string;
  email: string;
  password: string;
}

export interface OTPVerificationData {
  phone: string;
  code: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<User> {
    return simulateNetworkRequest(getCurrentUser(), 500);
  },

  async signup(data: SignupData): Promise<User> {
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      name: data.name,
      phone: data.phone,
      email: data.email,
      avatar: data.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      score: 70,
      scoreTier: 'acceptable',
      status: 'pending',
      createdAt: new Date().toISOString(),
      isVerified: false,
    };
    mockUsers.push(newUser);
    return simulateNetworkRequest(newUser, 600);
  },

  async verifyOTP(data: OTPVerificationData): Promise<User> {
    const user = mockUsers.find(u => u.phone === data.phone);
    if (user) {
      user.isVerified = true;
      user.status = 'verified';
    }
    return simulateNetworkRequest(user || getCurrentUser(), 400);
  },

  async resendOTP(phone: string): Promise<void> {
    return simulateNetworkRequest(undefined, 300);
  },

  async forgotPassword(phone: string): Promise<void> {
    return simulateNetworkRequest(undefined, 300);
  },

  async resetPassword(data: { phone: string; code: string; newPassword: string }): Promise<void> {
    return simulateNetworkRequest(undefined, 400);
  },

  async logout(): Promise<void> {
    return simulateNetworkRequest(undefined, 200);
  },
};

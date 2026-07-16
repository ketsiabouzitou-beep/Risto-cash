import { User } from '../types';
import { mockUsers, getCurrentUser } from '../mocks/users';
import { simulateNetworkRequest } from './delay';

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
}

export const userService = {
  async getCurrentUser(): Promise<User> {
    return simulateNetworkRequest(getCurrentUser(), 300);
  },

  async getUserById(id: string): Promise<User | undefined> {
    const user = mockUsers.find(u => u.id === id);
    return simulateNetworkRequest(user, 300);
  },

  async updateProfile(data: UpdateProfileData): Promise<User> {
    const user = getCurrentUser();
    if (data.name) user.name = data.name;
    if (data.email) user.email = data.email;
    if (data.phone) user.phone = data.phone;
    return simulateNetworkRequest(user, 500);
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    return simulateNetworkRequest(undefined, 400);
  },

  async enable2FA(): Promise<void> {
    return simulateNetworkRequest(undefined, 300);
  },

  async disable2FA(): Promise<void> {
    return simulateNetworkRequest(undefined, 300);
  },
};

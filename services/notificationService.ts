import { Notification, ActivityLog } from '../types';
import { mockNotifications } from '../mocks/notifications';
import { mockActivityLog } from '../mocks/activityLog';
import { simulateNetworkRequest } from './delay';

export const notificationService = {
  async getNotifications(userId: string): Promise<Notification[]> {
    const notifications = mockNotifications.filter((n: Notification) => n.userId === userId);
    return simulateNetworkRequest(notifications, 300);
  },

  async markAsRead(notificationId: string): Promise<void> {
    const notification = mockNotifications.find((n: Notification) => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
    }
    return simulateNetworkRequest(undefined, 200);
  },

  async markAllAsRead(userId: string): Promise<void> {
    mockNotifications.forEach((n: Notification) => {
      if (n.userId === userId) {
        n.isRead = true;
      }
    });
    return simulateNetworkRequest(undefined, 300);
  },

  async getActivityLog(userId: string): Promise<ActivityLog[]> {
    const logs = mockActivityLog.filter((l: ActivityLog) => l.userId === userId);
    return simulateNetworkRequest(logs, 400);
  },
};

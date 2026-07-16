import { create } from 'zustand';
import { User, Tontine, Member, Tour, Cotisation, Notification, ActivityLog } from '../types';

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  
  // Tontine state
  selectedTontine: Tontine | null;
  tontines: Tontine[];
  members: Member[];
  tours: Tour[];
  
  // Cotisation state
  cotisations: Cotisation[];
  
  // Notification state
  notifications: Notification[];
  unreadCount: number;
  activityLog: ActivityLog[];
  
  // UI state
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setOnboarded: (isOnboarded: boolean) => void;
  setSelectedTontine: (tontine: Tontine | null) => void;
  setTontines: (tontines: Tontine[]) => void;
  setMembers: (members: Member[]) => void;
  setTours: (tours: Tour[]) => void;
  setCotisations: (cotisations: Cotisation[]) => void;
  setNotifications: (notifications: Notification[]) => void;
  setActivityLog: (log: ActivityLog[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isOnboarded: false,
  selectedTontine: null,
  tontines: [],
  members: [],
  tours: [],
  cotisations: [],
  notifications: [],
  unreadCount: 0,
  activityLog: [],
  isLoading: false,
  error: null,
  
  // Actions
  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setOnboarded: (isOnboarded) => set({ isOnboarded }),
  setSelectedTontine: (selectedTontine) => set({ selectedTontine }),
  setTontines: (tontines) => set({ tontines }),
  setMembers: (members) => set({ members }),
  setTours: (tours) => set({ tours }),
  setCotisations: (cotisations) => set({ cotisations }),
  setNotifications: (notifications) => set({ 
    notifications, 
    unreadCount: notifications.filter(n => !n.isRead).length 
  }),
  setActivityLog: (activityLog) => set({ activityLog }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  markNotificationAsRead: (notificationId) => set((state) => ({
    notifications: state.notifications.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    ),
    unreadCount: Math.max(0, state.unreadCount - 1),
  })),
  markAllNotificationsAsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, isRead: true })),
    unreadCount: 0,
  })),
  logout: () => set({
    user: null,
    isAuthenticated: false,
    selectedTontine: null,
    tontines: [],
    members: [],
    tours: [],
    cotisations: [],
    notifications: [],
    unreadCount: 0,
    activityLog: [],
    error: null,
  }),
}));

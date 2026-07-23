import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { notificationService } from '../../services/notificationService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { ListSkeleton } from '../../components/Skeleton';
import { EmptyState } from '../../components/EmptyState';
import { Bell, CreditCard, RefreshCw, User as UserIcon, Settings, Megaphone } from 'lucide-react-native';

export default function NotificationsScreen() {
  const router = useRouter();
  const { user, notifications, setNotifications, markNotificationAsRead, markAllNotificationsAsRead, setLoading } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setIsLoading(true);
    setLoading(true);
    try {
      const data = await notificationService.getNotifications(user?.id || '1');
      setNotifications(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les notifications');
    } finally {
      setIsLoading(false);
      setLoading(false);
    }
  };

  const handleNotificationPress = async (notificationId: string) => {
    markNotificationAsRead(notificationId);
  };

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead();
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Notifications</Text>
          </View>
          <ListSkeleton count={3} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.title}>Notifications</Text>
            {notifications.some(n => !n.isRead) && (
              <TouchableOpacity onPress={handleMarkAllRead}>
                <Text style={styles.markAllRead}>Tout marquer comme lu</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {notifications.length === 0 ? (
          <EmptyState
            icon={<Bell size={48} color={colors.textMuted} />}
            title="Aucune notification"
            message="Vous n'avez pas de nouvelles notifications pour le moment"
          />
        ) : (
          <View style={styles.list}>
            {notifications.map((notification) => (
              <TouchableOpacity
                key={notification.id}
                style={[
                  styles.notificationItem,
                  !notification.isRead && styles.notificationUnread,
                ]}
                onPress={() => handleNotificationPress(notification.id)}
              >
                <View style={styles.notificationIcon}>
                  <Text style={styles.icon}>{getNotificationIcon(notification.type)}</Text>
                </View>
                <View style={styles.notificationContent}>
                  <Text style={styles.notificationTitle}>{notification.title}</Text>
                  <Text style={styles.notificationMessage} numberOfLines={2}>
                    {notification.message}
                  </Text>
                  <Text style={styles.notificationTime}>
                    {formatTime(notification.createdAt)}
                  </Text>
                </View>
                {!notification.isRead && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'payment': return <CreditCard size={24} color={colors.greenDark} />;
    case 'tour': return <RefreshCw size={24} color={colors.greenDark} />;
    case 'admin': return <UserIcon size={24} color={colors.greenDark} />;
    case 'system': return <Settings size={24} color={colors.greenDark} />;
    default: return <Megaphone size={24} color={colors.greenDark} />;
  }
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `Il y a ${diffMins} min`;
  if (diffHours < 24) return `Il y a ${diffHours} h`;
  if (diffDays < 7) return `Il y a ${diffDays} j`;
  return date.toLocaleDateString('fr-FR');
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  content: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 48,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
  },
  markAllRead: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.greenDark,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 24,
  },
  notificationItem: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
  },
  notificationUnread: {
    backgroundColor: colors.surface2,
    borderColor: colors.greenMid,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
    marginBottom: 4,
  },
  notificationMessage: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  notificationTime: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 10,
    color: colors.textMuted,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.greenDark,
    marginLeft: 8,
    alignSelf: 'flex-start',
  },
});

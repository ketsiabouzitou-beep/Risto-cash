import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { userService } from '../../services/userService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { ScoreGauge } from '../../components/ScoreGauge';
import { AmountText } from '../../components/AmountText';
import { ListSkeleton } from '../../components/Skeleton';
import { Trophy, Check, AlertTriangle, Ban, User, Lock, BarChart3, FileText, HelpCircle } from 'lucide-react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, setUser, logout } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    setIsLoading(true);
    try {
      const userData = await userService.getCurrentUser();
      setUser(userData);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger le profil');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Se déconnecter', onPress: () => logout() },
      ]
    );
  };

  const getScoreTierInfo = (score: number) => {
    if (score >= 90) return { label: 'Excellent', color: colors.greenDark, badge: <Trophy size={20} color={colors.greenDark} /> };
    if (score >= 75) return { label: 'Fiable', color: colors.greenMid, badge: <Check size={20} color={colors.greenMid} /> };
    if (score >= 60) return { label: 'Acceptable', color: colors.yellow, badge: <AlertTriangle size={20} color={colors.yellow} /> };
    if (score >= 40) return { label: 'Risqué', color: colors.yellowLight, badge: <AlertTriangle size={20} color={colors.yellowLight} /> };
    return { label: 'Bloqué', color: colors.redSoft, badge: <Ban size={20} color={colors.redSoft} /> };
  };

  if (isLoading || !user) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Mon Profil</Text>
          </View>
          <ListSkeleton count={3} />
        </ScrollView>
      </View>
    );
  }

  const scoreInfo = getScoreTierInfo(user.score);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Mon Profil</Text>
        </View>

        {/* Score Section */}
        <View style={styles.scoreSection}>
          <View style={styles.scoreHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user.avatar}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userPhone}>{user.phone}</Text>
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>
                  {user.isVerified ? '✓ Vérifié' : '⏳ En attente'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.scoreGaugeContainer}>
            <ScoreGauge value={user.score} size="lg" />
          </View>

          <View style={styles.scoreInfo}>
            <Text style={[styles.scoreLabel, { color: scoreInfo.color }]}>
              {scoreInfo.badge} {scoreInfo.label}
            </Text>
            <Text style={styles.scoreDescription}>
              Basé sur vos paiements et votre historique
            </Text>
          </View>
        </View>

        {/* Score Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Détail du score</Text>
          <View style={styles.scoreBreakdown}>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreItemLabel}>Paiements à temps</Text>
              <Text style={styles.scoreItemValue}>40 pts</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreItemLabel}>Zéro retard (6 mois)</Text>
              <Text style={styles.scoreItemValue}>20 pts</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreItemLabel}>Tontines complétées</Text>
              <Text style={styles.scoreItemValue}>20 pts</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreItemLabel}>Ancienneté</Text>
              <Text style={styles.scoreItemValue}>10 pts</Text>
            </View>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreItemLabel}>Profil vérifié</Text>
              <Text style={styles.scoreItemValue}>10 pts</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <User size={24} color={colors.greenDark} style={styles.menuIcon} />
            <Text style={styles.menuLabel}>Informations personnelles</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Lock size={24} color={colors.greenDark} style={styles.menuIcon} />
            <Text style={styles.menuLabel}>Sécurité</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <FileText size={24} color={colors.greenDark} style={styles.menuIcon} />
            <Text style={styles.menuLabel}>Historique des tontines</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <BarChart3 size={24} color={colors.greenDark} style={styles.menuIcon} />
            <Text style={styles.menuLabel}>Journal d'activité</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <HelpCircle size={24} color={colors.greenDark} style={styles.menuIcon} />
            <Text style={styles.menuLabel}>Aide et support</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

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
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
  },
  scoreSection: {
    backgroundColor: colors.surface,
    margin: 24,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 24,
    color: colors.textDark,
    fontWeight: '700',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: fonts.hammersmith,
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 4,
  },
  userPhone: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 8,
  },
  verifiedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  verifiedText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    color: colors.greenDark,
    fontWeight: '500',
  },
  scoreGaugeContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreInfo: {
    alignItems: 'center',
  },
  scoreLabel: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    marginBottom: 4,
  },
  scoreDescription: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 16,
  },
  scoreBreakdown: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  scoreItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  scoreItemLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textDark,
  },
  scoreItemValue: {
    fontFamily: fonts.dmMono.medium,
    fontSize: 14,
    color: colors.greenDark,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuLabel: {
    flex: 1,
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  menuArrow: {
    fontSize: 24,
    color: colors.textMuted,
  },
  logoutButton: {
    margin: 24,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.redSoft,
    alignItems: 'center',
  },
  logoutText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.redSoft,
    fontWeight: '500',
  },
});

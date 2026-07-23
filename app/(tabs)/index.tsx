import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { tontineService } from '../../services/tontineService';
import { Tontine } from '../../types';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { TontineCard } from '../../components/TontineCard';
import { AmountText } from '../../components/AmountText';
import { MemberRow } from '../../components/MemberRow';
import { StatusBadge } from '../../components/StatusBadge';
import { IconButton } from '../../components/IconButton';
import { ListSkeleton } from '../../components/Skeleton';
import { Bell, Plus, Link, CreditCard } from 'lucide-react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user, tontines, setTontines, setLoading } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTontines();
  }, []);

  const loadTontines = async () => {
    setIsLoading(true);
    setLoading(true);
    try {
      const data = await tontineService.getTontines();
      setTontines(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les tontines');
    } finally {
      setIsLoading(false);
      setLoading(false);
    }
  };

  const activeTontines = tontines.filter(t => t.status === 'active');
  const nextBeneficiary = {
    name: 'François Massamba',
    amount: 50000,
    currency: 'FCFA' as const,
    date: '20 Juillet 2024',
  };
  const lateMembers = [
    { id: '1', name: 'François Massamba', status: 'en_retard' as const },
    { id: '2', name: 'Pierre Moukoko', status: 'penalise' as const },
  ];

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.greeting}>Bonjour, {user?.name?.split(' ')[0]} 👋</Text>
            <Text style={styles.subtitle}>Voici le résumé de vos tontines</Text>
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
            <View>
              <Text style={styles.greeting}>Bonjour, {user?.name?.split(' ')[0]}</Text>
              <Text style={styles.subtitle}>Voici le résumé de vos tontines</Text>
            </View>
            <IconButton icon={<Bell size={24} color={colors.greenDark} />} onPress={() => router.push('/(tabs)/notifications')} />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/tontine/create')}
          >
            <Plus size={24} color={colors.greenDark} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>Créer</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/tontine/join')}
          >
            <Link size={24} color={colors.greenDark} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>Rejoindre</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/cotisation/pay')}
          >
            <CreditCard size={24} color={colors.greenDark} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>Payer</Text>
          </TouchableOpacity>
        </View>

        {/* Next Beneficiary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Prochain bénéficiaire</Text>
          <View style={styles.beneficiaryCard}>
            <View style={styles.beneficiaryInfo}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>FM</Text>
              </View>
              <View>
                <Text style={styles.beneficiaryName}>{nextBeneficiary.name}</Text>
                <Text style={styles.beneficiaryDate}>{nextBeneficiary.date}</Text>
              </View>
            </View>
            <AmountText value={nextBeneficiary.amount} unit={nextBeneficiary.currency} size="lg" />
          </View>
        </View>

        {/* Active Tontines */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Tontines actives</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/tontines')}>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {activeTontines.map((tontine) => (
              <View key={tontine.id} style={styles.cardWrapper}>
                <TontineCard 
                  tontine={tontine} 
                  onPress={() => router.push(`/tontine/${tontine.id}`)} 
                />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Late Members */}
        {lateMembers.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Membres en retard</Text>
            {lateMembers.map((member) => (
              <View key={member.id} style={styles.memberRow}>
                <Text style={styles.memberName}>{member.name}</Text>
                <StatusBadge status={member.status} size="sm" />
              </View>
            ))}
          </View>
        )}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontFamily: fonts.hammersmith,
    fontSize: 24,
    color: colors.textDark,
  },
  subtitle: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },
  icon: {
    fontSize: 24,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionLabel: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    color: colors.textDark,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    color: colors.textDark,
  },
  seeAll: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.greenDark,
    fontWeight: '500',
  },
  beneficiaryCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  beneficiaryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 16,
    color: colors.textDark,
    fontWeight: '700',
  },
  beneficiaryName: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 16,
    color: colors.textDark,
    fontWeight: '500',
  },
  beneficiaryDate: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },
  cardWrapper: {
    width: 280,
    marginRight: 12,
  },
  memberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  memberName: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
});

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useStore } from '../../store/useStore';
import { tontineService } from '../../services/tontineService';
import { Tontine } from '../../types';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { AmountText } from '../../components/AmountText';
import { StatusBadge } from '../../components/StatusBadge';
import { MemberRow } from '../../components/MemberRow';
import { PrimaryButton } from '../../components/PrimaryButton';
import { IconButton } from '../../components/IconButton';
import { ListSkeleton } from '../../components/Skeleton';
import { handleBack } from '../../utils/navigation';

export default function TontineDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { setSelectedTontine, members, setMembers, tours, setTours, setLoading } = useStore();
  const [tontine, setTontine] = useState<Tontine | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTontineData();
  }, [id]);

  const loadTontineData = async () => {
    setIsLoading(true);
    setLoading(true);
    try {
      const tontineData = await tontineService.getTontineById(id as string);
      if (tontineData) {
        setTontine(tontineData);
        setSelectedTontine(tontineData);

        const [membersData, toursData] = await Promise.all([
          tontineService.getMembers(tontineData.id),
          tontineService.getTours(tontineData.id),
        ]);
        setMembers(membersData);
        setTours(toursData);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les détails de la tontine');
    } finally {
      setIsLoading(false);
      setLoading(false);
    }
  };

  if (isLoading || !tontine) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
            <Text style={styles.title}>Détail Tontine</Text>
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
          <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
          <Text style={styles.title}>{tontine.name}</Text>
          <View style={{ width: 44 }} />
        </View>

        {/* Tontine Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Montant</Text>
            <AmountText value={tontine.amount} unit={tontine.currency} size="lg" />
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Fréquence</Text>
            <Text style={styles.infoValue}>{getFrequencyLabel(tontine.frequency)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Membres</Text>
            <Text style={styles.infoValue}>{tontine.memberCount}/{tontine.maxMembers}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Progression</Text>
            <Text style={styles.infoValue}>{tontine.currentTour}/{tontine.totalTours} tours</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Statut</Text>
            <StatusBadge status={tontine.status === 'active' ? 'a_jour' : 'en_retard'} size="sm" />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <PrimaryButton 
            title="Voir les membres" 
            onPress={() => router.push('/tontine/members')}
            style={styles.actionButton}
          />
          <PrimaryButton 
            title="Historique des cotisations" 
            onPress={() => router.push('/tontine/cotisations')}
            style={styles.actionButton}
          />
          <PrimaryButton 
            title="Tours et distribution" 
            onPress={() => router.push('/tontine/tours')}
            style={styles.actionButton}
          />
        </View>

        {/* Next Tour */}
        {tours.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Prochain tour</Text>
            <View style={styles.nextTourCard}>
              <View style={styles.tourInfo}>
                <Text style={styles.tourLabel}>Tour {tours[0].tourNumber}</Text>
                <Text style={styles.tourBeneficiary}>Bénéficiaire: {tours[0].beneficiaryName}</Text>
                <Text style={styles.tourDate}>{formatDate(tours[0].scheduledDate)}</Text>
              </View>
              <AmountText value={tours[0].amount} unit={tours[0].currency} size="md" />
            </View>
          </View>
        )}

        {/* Recent Members */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Membres</Text>
            <TouchableOpacity onPress={() => router.push('/tontine/members')}>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          {members.slice(0, 3).map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              onPress={() => router.push(`/member/${member.userId}`)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const getFrequencyLabel = (frequency: string) => {
  switch (frequency) {
    case 'weekly': return 'Hebdomadaire';
    case 'biweekly': return 'Bihebdomadaire';
    case 'monthly': return 'Mensuel';
    default: return frequency;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    paddingTop: 48,
  },
  backIcon: {
    fontSize: 32,
    color: colors.textDark,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 20,
    color: colors.textDark,
  },
  infoCard: {
    backgroundColor: colors.surface,
    margin: 24,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  infoValue: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  actions: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  actionButton: {
    marginBottom: 12,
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
  nextTourCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tourInfo: {
    flex: 1,
  },
  tourLabel: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
    marginBottom: 4,
  },
  tourBeneficiary: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  tourDate: {
    fontFamily: fonts.dmMono.medium,
    fontSize: 12,
    color: colors.textMuted,
  },
});

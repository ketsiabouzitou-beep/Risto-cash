import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { cotisationService } from '../../services/cotisationService';
import { Cotisation } from '../../types';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { AmountText } from '../../components/AmountText';
import { StatusBadge } from '../../components/StatusBadge';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';
import { ListSkeleton } from '../../components/Skeleton';

export default function CotisationsScreen() {
  const router = useRouter();
  const { user, selectedTontine, cotisations, setCotisations, setLoading } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCotisations();
  }, [selectedTontine]);

  const loadCotisations = async () => {
    if (!selectedTontine) return;
    setIsLoading(true);
    setLoading(true);
    try {
      const data = await cotisationService.getCotisationsByTontine(selectedTontine.id);
      setCotisations(data);
    } catch (error) {
      console.error('Error loading cotisations:', error);
    } finally {
      setIsLoading(false);
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
            <Text style={styles.title}>Cotisations</Text>
            <View style={{ width: 44 }} />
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
          <Text style={styles.title}>Historique des cotisations</Text>
          <View style={{ width: 44 }} />
        </View>

        <TouchableOpacity 
          style={styles.payButton}
          onPress={() => router.push('/cotisation/pay')}
        >
          <Text style={styles.payButtonText}>Effectuer une cotisation</Text>
        </TouchableOpacity>

        <View style={styles.list}>
          {cotisations.map((cotisation) => (
            <View key={cotisation.id} style={styles.item}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemUser}>{cotisation.userName}</Text>
                <Text style={styles.itemDate}>{formatDate(cotisation.dueDate)}</Text>
              </View>
              <View style={styles.itemDetails}>
                <AmountText value={cotisation.amount} unit={cotisation.currency} size="sm" />
                <StatusBadge status={cotisation.status} size="sm" />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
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
  payButton: {
    margin: 24,
    padding: 16,
    backgroundColor: colors.greenDark,
    borderRadius: 12,
    alignItems: 'center',
  },
  payButtonText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 16,
    color: colors.surface,
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: 24,
  },
  item: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  itemUser: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
    marginBottom: 4,
  },
  itemDate: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
  },
  itemDetails: {
    alignItems: 'flex-end',
  },
});

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { AmountText } from '../../components/AmountText';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';

export default function ToursScreen() {
  const router = useRouter();
  const { tours, selectedTontine } = useStore();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
          <Text style={styles.title}>Tours & Distribution</Text>
          <View style={{ width: 44 }} />
        </View>

        <TouchableOpacity 
          style={styles.drawButton}
          onPress={() => router.push('/tontine/draw')}
        >
          <Text style={styles.drawButtonText}>🎲 Lancer un tirage aléatoire</Text>
        </TouchableOpacity>

        <View style={styles.list}>
          {tours.map((tour, index) => (
            <View key={tour.id} style={[styles.item, tour.status === 'completed' && styles.itemCompleted]}>
              <View style={styles.itemLeft}>
                <View style={styles.position}>
                  <Text style={styles.positionText}>{index + 1}</Text>
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemBeneficiary}>{tour.beneficiaryName}</Text>
                  <Text style={styles.itemDate}>{formatDate(tour.scheduledDate)}</Text>
                </View>
              </View>
              <View style={styles.itemRight}>
                <AmountText value={tour.amount} unit={tour.currency} size="sm" />
                <Text style={[styles.itemStatus, getStatusStyle(tour.status)]}>
                  {getStatusText(tour.status)}
                </Text>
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

const getStatusText = (status: string) => {
  switch (status) {
    case 'completed': return 'Complété';
    case 'in_progress': return 'En cours';
    case 'scheduled': return 'Programmé';
    default: return status;
  }
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'completed': return { color: colors.greenDark };
    case 'in_progress': return { color: colors.yellow };
    case 'scheduled': return { color: colors.textMuted };
    default: return { color: colors.textMuted };
  }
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
  drawButton: {
    margin: 24,
    padding: 16,
    backgroundColor: colors.yellow,
    borderRadius: 12,
    alignItems: 'center',
  },
  drawButtonText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 16,
    color: colors.textDark,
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
  },
  itemCompleted: {
    backgroundColor: colors.surface2,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  position: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.greenDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  positionText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 14,
    color: colors.surface,
    fontWeight: '700',
  },
  itemInfo: {
    flex: 1,
  },
  itemBeneficiary: {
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
  itemRight: {
    alignItems: 'flex-end',
  },
  itemStatus: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});

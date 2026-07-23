import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { cotisationService } from '../../services/cotisationService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { AmountText } from '../../components/AmountText';
import { PrimaryButton } from '../../components/PrimaryButton';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';

export default function PayCotisationScreen() {
  const router = useRouter();
  const { selectedTontine } = useStore();
  const [method, setMethod] = useState<'mobile_money' | 'cash' | 'bank'>('mobile_money');
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    try {
      const cotisation = await cotisationService.payCotisation({
        tontineId: selectedTontine?.id || '',
        tourId: 'tour1',
        amount: selectedTontine?.amount || 0,
        currency: selectedTontine?.currency || 'FCFA',
        method,
      });
      router.push('/cotisation/receipt');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de traiter le paiement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
          <Text style={styles.title}>Payer une cotisation</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Tontine</Text>
          <Text style={styles.summaryValue}>{selectedTontine?.name}</Text>
          
          <Text style={styles.summaryLabel}>Montant à payer</Text>
          <AmountText value={selectedTontine?.amount || 0} unit={selectedTontine?.currency || 'FCFA'} size="xl" />
        </View>

        <View style={styles.methods}>
          <Text style={styles.methodsTitle}>Méthode de paiement</Text>
          {[
            { id: 'mobile_money', label: 'Mobile Money', icon: '📱' },
            { id: 'cash', label: 'Espèces', icon: '💵' },
            { id: 'bank', label: 'Virement bancaire', icon: '🏦' },
          ].map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[styles.method, method === m.id && styles.methodActive]}
              onPress={() => setMethod(m.id as any)}
            >
              <Text style={styles.methodIcon}>{m.icon}</Text>
              <Text style={styles.methodLabel}>{m.label}</Text>
              {method === m.id && <Text style={styles.check}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>

        <PrimaryButton 
          title="Confirmer le paiement" 
          onPress={handlePay}
          loading={loading}
          style={styles.button}
        />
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
  summary: {
    backgroundColor: colors.surface,
    margin: 24,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 4,
  },
  summaryValue: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 16,
    color: colors.textDark,
    fontWeight: '500',
    marginBottom: 16,
  },
  methods: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  methodsTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 16,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  methodActive: {
    borderColor: colors.greenDark,
    backgroundColor: colors.surface2,
  },
  methodIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  methodLabel: {
    flex: 1,
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  check: {
    fontSize: 20,
    color: colors.greenDark,
  },
  button: {
    marginHorizontal: 24,
    marginBottom: 32,
  },
});

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { AmountText } from '../../components/AmountText';
import { PrimaryButton } from '../../components/PrimaryButton';

export default function ReceiptScreen() {
  const router = useRouter();

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Reçu de paiement RistoCash - Montant: 50,000 FCFA',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✓</Text>
        </View>
        
        <Text style={styles.title}>Paiement réussi !</Text>
        <Text style={styles.subtitle}>Votre cotisation a été enregistrée</Text>

        <View style={styles.receipt}>
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Tontine</Text>
            <Text style={styles.receiptValue}>Épargne Famille Mbemba</Text>
          </View>
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Montant</Text>
            <AmountText value={50000} unit="FCFA" size="lg" />
          </View>
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Date</Text>
            <Text style={styles.receiptValue}>16 Juillet 2024</Text>
          </View>
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Méthode</Text>
            <Text style={styles.receiptValue}>Mobile Money</Text>
          </View>
          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>Référence</Text>
            <Text style={styles.receiptValue}>RC-2024-0716-001</Text>
          </View>
        </View>

        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Text style={styles.shareButtonText}>📤 Partager le reçu</Text>
        </TouchableOpacity>

        <PrimaryButton 
          title="Retour à l'accueil" 
          onPress={() => router.replace('/(tabs)')}
          style={styles.button}
        />
      </View>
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
    padding: 24,
    justifyContent: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.greenDark,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
    color: colors.surface,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 32,
  },
  receipt: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  receiptLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  receiptValue: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  shareButton: {
    padding: 16,
    backgroundColor: colors.surface2,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  shareButtonText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  button: {
    marginTop: 8,
  },
});

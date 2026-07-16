import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { authService } from '../../services/authService';
import { useStore } from '../../store/useStore';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { PrimaryButton } from '../../components/PrimaryButton';

export default function VerifyScreen() {
  const router = useRouter();
  const { user, setAuthenticated } = useStore();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);

  const handleVerify = async () => {
    if (code.length !== 6) {
      Alert.alert('Erreur', 'Veuillez entrer le code à 6 chiffres');
      return;
    }

    setLoading(true);
    try {
      await authService.verifyOTP({ phone: user?.phone || '', code });
      setAuthenticated(true);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Erreur', 'Code invalide');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    
    try {
      await authService.resendOTP(user?.phone || '');
      setCountdown(30);
      Alert.alert('Succès', 'Nouveau code envoyé');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de renvoyer le code');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>📱</Text>
        <Text style={styles.title}>Vérification</Text>
        <Text style={styles.subtitle}>
          Entrez le code à 6 chiffres envoyé au {user?.phone}
        </Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.codeInput}
          placeholder="000000"
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={6}
          textAlign="center"
        />

        <PrimaryButton 
          title="Vérifier" 
          onPress={handleVerify}
          loading={loading}
          style={styles.button}
        />

        <TouchableOpacity 
          onPress={handleResend}
          disabled={countdown > 0}
          style={styles.resendButton}
        >
          <Text style={[styles.resendText, countdown > 0 && styles.resendTextDisabled]}>
            {countdown > 0 ? `Renvoyer dans ${countdown}s` : 'Renvoyer le code'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
  form: {
    gap: 16,
  },
  codeInput: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontFamily: fonts.dmMono.medium,
    fontSize: 24,
    color: colors.textDark,
    letterSpacing: 8,
  },
  button: {
    marginTop: 8,
  },
  resendButton: {
    padding: 16,
    alignItems: 'center',
  },
  resendText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.greenDark,
    fontWeight: '500',
  },
  resendTextDisabled: {
    color: colors.textMuted,
  },
});

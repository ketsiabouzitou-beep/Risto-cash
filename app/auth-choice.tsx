import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { Wallet } from 'lucide-react-native';

export default function AuthChoice() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Wallet size={80} color={colors.greenDark} style={styles.logo} />
        <Text style={styles.title}>RistoCash</Text>
        <Text style={styles.subtitle}>Bienvenue sur votre plateforme d'épargne collective</Text>
      </View>

      <View style={styles.buttons}>
        <PrimaryButton 
          title="Créer un compte" 
          onPress={() => router.push('signup')}
        />
        <SecondaryButton 
          title="Se connecter" 
          onPress={() => router.push('login')}
        />
      </View>

      <TouchableOpacity style={styles.forgotContainer}>
        <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
      </TouchableOpacity>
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
  logo: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 36,
    color: colors.textDark,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
  },
  buttons: {
    gap: 16,
  },
  forgotContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  forgotText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
});

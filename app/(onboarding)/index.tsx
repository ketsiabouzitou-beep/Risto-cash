import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';

export default function SplashScreen() {
  const router = useRouter();
  const { isOnboarded, isAuthenticated } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isOnboarded) {
        if (isAuthenticated) {
          router.replace('/(tabs)');
        } else {
          router.replace('/(auth)');
        }
      } else {
        router.replace('/(onboarding)/slides');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isOnboarded, isAuthenticated, router]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>💰</Text>
        <Text style={styles.title}>RistoCash</Text>
        <Text style={styles.subtitle}>Épargne collective, confiance partagée</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.greenDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 36,
    color: colors.surface,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 16,
    color: colors.greenLight,
  },
});

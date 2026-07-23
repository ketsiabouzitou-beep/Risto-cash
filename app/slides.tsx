import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../store/useStore';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';
import { PrimaryButton } from '../components/PrimaryButton';
import { Handshake, Shield, TrendingUp } from 'lucide-react-native';

const slides = [
  {
    id: 1,
    icon: <Handshake size={80} color={colors.greenDark} />,
    title: 'Épargnez ensemble',
    description: 'Rejoignez des tontines de confiance avec votre communauté. Cotisations régulières et tours de rotation transparents.',
  },
  {
    id: 2,
    icon: <TrendingUp size={80} color={colors.greenDark} />,
    title: 'Score de fiabilité',
    description: 'Un système de score basé sur votre historique de paiements. Plus votre score est élevé, plus vous êtes fiable.',
  },
  {
    id: 3,
    icon: <Shield size={80} color={colors.greenDark} />,
    title: '100% sécurisé',
    description: 'Vos fonds sont protégés par notre système de caution numérique. Transactions traçables et historique complet.',
  },
];

export default function OnboardingSlides() {
  const router = useRouter();
  const { setOnboarded } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setOnboarded(true);
      router.replace('auth-choice');
    }
  };

  const handleSkip = () => {
    setOnboarded(true);
    router.replace('auth-choice');
  };

  const currentSlide = slides[currentIndex];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.slideContainer}>
          <Text style={styles.icon}>{currentSlide.icon}</Text>
          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.description}>{currentSlide.description}</Text>
        </View>

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>

        <View style={styles.buttons}>
          {currentIndex < slides.length - 1 ? (
            <>
              <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
                <Text style={styles.skipText}>Passer</Text>
              </TouchableOpacity>
              <PrimaryButton title="Suivant" onPress={handleNext} />
            </>
          ) : (
            <PrimaryButton title="Commencer" onPress={handleNext} />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  scrollContent: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  slideContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  icon: {
    fontSize: 80,
    marginBottom: 24,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: colors.greenDark,
    width: 24,
  },
  buttons: {
    gap: 12,
  },
  skipButton: {
    padding: 16,
    alignItems: 'center',
  },
  skipText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '500',
  },
});

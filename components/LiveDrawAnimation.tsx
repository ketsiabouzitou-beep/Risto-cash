import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';
import { PartyPopper } from 'lucide-react-native';

interface LiveDrawAnimationProps {
  hash: string;
  onComplete: (result: string) => void;
}

export const LiveDrawAnimation: React.FC<LiveDrawAnimationProps> = ({ hash, onComplete }) => {
  const [countdown, setCountdown] = useState(5);
  const [revealed, setRevealed] = useState(false);
  const [result, setResult] = useState('');
  const scaleAnim = React.useRef(new Animated.Value(0)).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setRevealed(true);
          // Mock result - in real app this would come from the hash
          setResult('Jean-Pierre Mbemba');
          
          // Animate reveal
          Animated.sequence([
            Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(rotateAnim, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]).start(() => {
            onComplete('Jean-Pierre Mbemba');
          });
          
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  
  return (
    <View style={styles.container}>
      <View style={styles.hashContainer}>
        <Text style={styles.hashLabel}>Hash publié:</Text>
        <Text style={styles.hash}>{hash}</Text>
      </View>
      
      {!revealed ? (
        <View style={styles.countdownContainer}>
          <Animated.Text style={[styles.countdown, { transform: [{ scale: scaleAnim }] }]}>
            {countdown}
          </Animated.Text>
          <Text style={styles.countdownLabel}>Révélation dans...</Text>
        </View>
      ) : (
        <View style={styles.resultContainer}>
          <Animated.View style={[styles.resultCircle, { transform: [{ scale: scaleAnim }, { rotate: spin }] }]}>
            <PartyPopper size={48} color={colors.greenDark} />
          </Animated.View>
          <Text style={styles.resultLabel}>Bénéficiaire:</Text>
          <Text style={styles.result}>{result}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  hashContainer: {
    backgroundColor: colors.surface2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    width: '100%',
  },
  hashLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 8,
  },
  hash: {
    fontFamily: fonts.dmMono.medium,
    fontSize: 12,
    color: colors.textDark,
    wordBreak: 'break-all',
  },
  countdownContainer: {
    alignItems: 'center',
  },
  countdown: {
    fontFamily: fonts.hammersmith,
    fontSize: 120,
    color: colors.greenDark,
  },
  countdownLabel: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 16,
    color: colors.textMuted,
    marginTop: 16,
  },
  resultContainer: {
    alignItems: 'center',
  },
  resultCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.yellowLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  resultIcon: {
    // Not used anymore - icon component handles its own size
  },
  resultLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 8,
  },
  result: {
    fontFamily: fonts.hammersmith,
    fontSize: 24,
    color: colors.textDark,
    textAlign: 'center',
  },
});

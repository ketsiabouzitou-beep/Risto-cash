import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PaymentStatus } from '../types';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';

interface StatusBadgeProps {
  status: PaymentStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getStatusConfig = (status: PaymentStatus) => {
    switch (status) {
      case 'a_jour':
        return {
          label: 'À jour',
          backgroundColor: colors.surface2,
          textColor: colors.greenDark,
          icon: '✓',
        };
      case 'en_retard':
        return {
          label: 'En retard',
          backgroundColor: '#FFF8E6',
          textColor: colors.yellow,
          icon: '⏰',
        };
      case 'penalise':
        return {
          label: 'Pénalisé',
          backgroundColor: '#FFE6E6',
          textColor: colors.redSoft,
          icon: '⚠️',
        };
      case 'bloque':
        return {
          label: 'Bloqué',
          backgroundColor: '#FFCCCC',
          textColor: colors.redSoft,
          icon: '🚫',
        };
      default:
        return {
          label: status,
          backgroundColor: colors.surface2,
          textColor: colors.textMuted,
          icon: '',
        };
    }
  };
  
  const config = getStatusConfig(status);
  const padding = size === 'sm' ? 4 : 8;
  const fontSize = size === 'sm' ? 10 : 12;
  
  return (
    <View style={[styles.container, { backgroundColor: config.backgroundColor, paddingHorizontal: padding, paddingVertical: padding / 2 }]}>
      <Text style={[styles.text, { color: config.textColor, fontSize }]}>
        {config.icon} {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: fonts.dmSans.medium,
    fontWeight: '500',
  },
});

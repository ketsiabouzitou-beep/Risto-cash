import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PaymentStatus } from '../types';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';
import { Check, Clock, AlertTriangle, Ban } from 'lucide-react-native';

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
          icon: <Check size={size === 'sm' ? 12 : 14} color={colors.greenDark} />,
        };
      case 'en_retard':
        return {
          label: 'En retard',
          backgroundColor: '#FFF8E6',
          textColor: colors.yellow,
          icon: <Clock size={size === 'sm' ? 12 : 14} color={colors.yellow} />,
        };
      case 'penalise':
        return {
          label: 'Pénalisé',
          backgroundColor: '#FFE6E6',
          textColor: colors.redSoft,
          icon: <AlertTriangle size={size === 'sm' ? 12 : 14} color={colors.redSoft} />,
        };
      case 'bloque':
        return {
          label: 'Bloqué',
          backgroundColor: '#FFCCCC',
          textColor: colors.redSoft,
          icon: <Ban size={size === 'sm' ? 12 : 14} color={colors.redSoft} />,
        };
      default:
        return {
          label: status,
          backgroundColor: colors.surface2,
          textColor: colors.textMuted,
          icon: null,
        };
    }
  };
  
  const config = getStatusConfig(status);
  const padding = size === 'sm' ? 4 : 8;
  const fontSize = size === 'sm' ? 10 : 12;
  
  return (
    <View style={[styles.container, { backgroundColor: config.backgroundColor, paddingHorizontal: padding, paddingVertical: padding / 2 }]}>
      {config.icon ? (
        <View style={styles.iconContainer}>
          {config.icon}
        </View>
      ) : null}
      <Text style={[styles.text, { color: config.textColor, fontSize }]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconContainer: {
    marginRight: 2,
  },
  text: {
    fontFamily: fonts.dmSans.medium,
    fontWeight: '500',
  },
});

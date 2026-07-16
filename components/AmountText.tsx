import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';

interface AmountTextProps {
  value: number;
  unit?: 'FCFA' | 'CDF';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
}

export const AmountText: React.FC<AmountTextProps> = ({ 
  value, 
  unit = 'FCFA', 
  size = 'md',
  color = colors.textDark 
}) => {
  const formatAmount = (amount: number) => {
    return amount.toLocaleString('fr-FR');
  };
  
  const getFontSize = () => {
    switch (size) {
      case 'sm': return 12;
      case 'md': return 16;
      case 'lg': return 20;
      case 'xl': return 28;
      default: return 16;
    }
  };
  
  return (
    <Text style={[styles.text, { fontSize: getFontSize(), color }]}>
      {formatAmount(value)} {unit}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: fonts.dmMono.medium,
    fontWeight: '500',
  },
});

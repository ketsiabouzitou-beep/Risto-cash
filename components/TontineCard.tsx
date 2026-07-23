import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Tontine } from '../types';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';
import { AmountText } from './AmountText';
import { StatusBadge } from './StatusBadge';
import { Wallet, Briefcase, Users, BookOpen } from 'lucide-react-native';

interface TontineCardProps {
  tontine: Tontine;
  onPress: () => void;
}

export const TontineCard: React.FC<TontineCardProps> = ({ tontine, onPress }) => {
  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'famille': return <Users size={32} color={colors.greenDark} />;
      case 'business': return <Briefcase size={32} color={colors.greenDark} />;
      case 'education': return <BookOpen size={32} color={colors.greenDark} />;
      case 'epargne': return <Wallet size={32} color={colors.greenDark} />;
      default: return <Wallet size={32} color={colors.greenDark} />;
    }
  };
  
  const progress = (tontine.currentTour / tontine.totalTours) * 100;
  
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <View style={styles.icon}>{getThemeIcon(tontine.theme)}</View>
        <View style={styles.headerInfo}>
          <Text style={styles.name} numberOfLines={1}>{tontine.name}</Text>
          <Text style={styles.members}>{tontine.memberCount}/{tontine.maxMembers} membres</Text>
        </View>
        <StatusBadge status={tontine.status === 'active' ? 'a_jour' : 'en_retard'} size="sm" />
      </View>
      
      <View style={styles.body}>
        <View style={styles.amountContainer}>
          <Text style={styles.label}>Montant</Text>
          <AmountText value={tontine.amount} unit={tontine.currency} size="md" />
        </View>
        
        <View style={styles.progressContainer}>
          <Text style={styles.label}>Progression</Text>
          <Text style={styles.progress}>{tontine.currentTour}/{tontine.totalTours} tours</Text>
        </View>
      </View>
      
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.hammersmith,
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 4,
  },
  members: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  amountContainer: {
    flex: 1,
  },
  progressContainer: {
    alignItems: 'flex-end',
  },
  label: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  progress: {
    fontFamily: fonts.dmMono.medium,
    fontSize: 14,
    color: colors.textDark,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.surface2,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.greenMid,
    borderRadius: 3,
  },
});

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Member } from '../types';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';
import { StatusBadge } from './StatusBadge';

interface MemberRowProps {
  member: Member;
  onPress?: () => void;
  showPosition?: boolean;
}

export const MemberRow: React.FC<MemberRowProps> = ({ 
  member, 
  onPress,
  showPosition = true 
}) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{member.avatar}</Text>
      </View>
      
      <View style={styles.info}>
        <Text style={styles.name}>{member.name}</Text>
        <View style={styles.meta}>
          {showPosition && (
            <Text style={styles.position}>Position {member.rotationPosition}</Text>
          )}
          <Text style={styles.score}>Score: {member.score}</Text>
        </View>
      </View>
      
      <StatusBadge status={member.paymentStatus} size="sm" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 16,
    color: colors.textDark,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
    marginBottom: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  position: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginRight: 12,
  },
  score: {
    fontFamily: fonts.dmMono.medium,
    fontSize: 12,
    color: colors.textMuted,
  },
});

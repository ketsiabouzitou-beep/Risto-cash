import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { userService } from '../../services/userService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { ScoreGauge } from '../../components/ScoreGauge';
import { StatusBadge } from '../../components/StatusBadge';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';
import { Phone, BarChart3 } from 'lucide-react-native';

export default function MemberDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const mockMember = {
    id: id as string,
    name: 'Jean-Pierre Mbemba',
    phone: '+242 05 555 1234',
    email: 'jp.mbemba@email.com',
    avatar: 'JP',
    score: 92,
    paymentStatus: 'a_jour' as const,
    joinedAt: '2024-01-10',
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
          <Text style={styles.title}>Profil membre</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{mockMember.avatar}</Text>
          </View>
          <Text style={styles.name}>{mockMember.name}</Text>
          <Text style={styles.phone}>{mockMember.phone}</Text>
          <StatusBadge status={mockMember.paymentStatus} size="sm" />
        </View>

        <View style={styles.scoreSection}>
          <Text style={styles.sectionTitle}>Score de fiabilité</Text>
          <View style={styles.scoreGauge}>
            <ScoreGauge value={mockMember.score} size="lg" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{mockMember.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Membre depuis</Text>
            <Text style={styles.infoValue}>{formatDate(mockMember.joinedAt)}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <Phone size={20} color={colors.greenDark} />
            <Text style={styles.actionText}>Contacter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <BarChart3 size={20} color={colors.greenDark} />
            <Text style={styles.actionText}>Voir l'historique</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    paddingTop: 48,
  },
  backIcon: {
    fontSize: 32,
    color: colors.textDark,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 20,
    color: colors.textDark,
  },
  profile: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 32,
    color: colors.textDark,
    fontWeight: '700',
  },
  name: {
    fontFamily: fonts.hammersmith,
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 4,
  },
  phone: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 12,
  },
  scoreSection: {
    backgroundColor: colors.surface,
    margin: 24,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 16,
  },
  scoreGauge: {
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  infoValue: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  actions: {
    paddingHorizontal: 24,
    gap: 12,
  },
  actionButton: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  actionText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
});

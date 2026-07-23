import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { MemberRow } from '../../components/MemberRow';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';

export default function MembersScreen() {
  const router = useRouter();
  const { members, selectedTontine } = useStore();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
          <Text style={styles.title}>Membres</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>{selectedTontine?.name}</Text>
          <Text style={styles.infoSubtext}>{members.length} membres</Text>
        </View>

        <View style={styles.list}>
          {members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              onPress={() => router.push(`/member/${member.userId}`)}
              showPosition
            />
          ))}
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
  info: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  infoText: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    color: colors.textDark,
  },
  infoSubtext: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  list: {
    paddingHorizontal: 24,
  },
});

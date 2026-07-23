import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { LiveDrawAnimation } from '../../components/LiveDrawAnimation';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';

export default function DrawScreen() {
  const router = useRouter();

  const handleDrawComplete = (result: string) => {
    handleBack(router);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
        <Text style={styles.title}>Tirage aléatoire</Text>
        <View style={{ width: 44 }} />
      </View>

      <LiveDrawAnimation 
        hash="a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
        onComplete={handleDrawComplete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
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
});

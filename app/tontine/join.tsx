import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { tontineService } from '../../services/tontineService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { PrimaryButton } from '../../components/PrimaryButton';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';

export default function JoinTontineScreen() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [tontine, setTontine] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!code) {
      Alert.alert('Erreur', 'Veuillez entrer un code');
      return;
    }

    setLoading(true);
    try {
      const result = await tontineService.getTontineByCode(code);
      if (result) {
        setTontine(result);
        setSearched(true);
      } else {
        Alert.alert('Non trouvé', 'Aucune tontine trouvée avec ce code');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de rechercher la tontine');
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    setLoading(true);
    try {
      await tontineService.joinTontine({ code });
      Alert.alert('Succès', 'Vous avez rejoint la tontine', [
        { text: 'OK', onPress: () => router.push(`/tontine/${tontine.id}`) },
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de rejoindre la tontine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <IconButton icon={<Text style={styles.backIcon}>‹</Text>} onPress={() => handleBack(router)} />
          <Text style={styles.title}>Rejoindre une tontine</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.label}>Code de la tontine</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: TMB2024"
            value={code}
            onChangeText={setCode}
            autoCapitalize="characters"
          />
          <PrimaryButton 
            title="Rechercher" 
            onPress={handleSearch}
            loading={loading}
            style={styles.searchButton}
          />
        </View>

        {searched && tontine && (
          <View style={styles.preview}>
            <Text style={styles.previewTitle}>Aperçu de la tontine</Text>
            
            <View style={styles.previewCard}>
              <Text style={styles.tontineName}>{tontine.name}</Text>
              <Text style={styles.tontineDescription}>{tontine.description}</Text>
              
              <View style={styles.previewInfo}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Montant</Text>
                  <Text style={styles.infoValue}>{tontine.amount.toLocaleString()} {tontine.currency}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Fréquence</Text>
                  <Text style={styles.infoValue}>{tontine.frequency}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Membres</Text>
                  <Text style={styles.infoValue}>{tontine.memberCount}/{tontine.maxMembers}</Text>
                </View>
              </View>
            </View>

            <PrimaryButton 
              title="Rejoindre cette tontine" 
              onPress={handleJoin}
              loading={loading}
              style={styles.joinButton}
            />
          </View>
        )}

        {searched && !tontine && (
          <View style={styles.notFound}>
            <Text style={styles.notFoundIcon}>🔍</Text>
            <Text style={styles.notFoundTitle}>Tontine non trouvée</Text>
            <Text style={styles.notFoundMessage}>
              Vérifiez le code et réessayez, ou contactez l'administrateur de la tontine
            </Text>
          </View>
        )}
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
  searchSection: {
    padding: 24,
  },
  label: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontFamily: fonts.dmSans.regular,
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  searchButton: {
    marginTop: 8,
  },
  preview: {
    padding: 24,
  },
  previewTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 16,
  },
  previewCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    marginBottom: 24,
  },
  tontineName: {
    fontFamily: fonts.hammersmith,
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 8,
  },
  tontineDescription: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 16,
  },
  previewInfo: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 16,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  joinButton: {
    marginTop: 8,
  },
  notFound: {
    padding: 24,
    alignItems: 'center',
  },
  notFoundIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  notFoundTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 8,
  },
  notFoundMessage: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

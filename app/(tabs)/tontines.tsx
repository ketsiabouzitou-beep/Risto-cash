import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../store/useStore';
import { tontineService } from '../../services/tontineService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { TontineCard } from '../../components/TontineCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ListSkeleton } from '../../components/Skeleton';

export default function TontinesScreen() {
  const router = useRouter();
  const { tontines, setTontines, setLoading } = useStore();
  const [loading, setLoadingLocal] = useState(true);

  useEffect(() => {
    loadTontines();
  }, []);

  const loadTontines = async () => {
    setLoadingLocal(true);
    setLoading(true);
    try {
      const data = await tontineService.getTontines();
      setTontines(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les tontines');
    } finally {
      setLoadingLocal(false);
      setLoading(false);
    }
  };

  if (loadingLocal) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Mes Tontines</Text>
          </View>
          <ListSkeleton count={3} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Mes Tontines</Text>
          <PrimaryButton 
            title="Créer une tontine" 
            onPress={() => router.push('/tontine/create')}
            style={styles.createButton}
          />
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity style={[styles.tab, styles.tabActive]}>
            <Text style={[styles.tabText, styles.tabTextActive]}>Actives</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Complétées</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          {tontines.map((tontine) => (
            <TontineCard
              key={tontine.id}
              tontine={tontine}
              onPress={() => router.push(`/tontine/${tontine.id}`)}
            />
          ))}
        </View>

        <TouchableOpacity 
          style={styles.joinButton}
          onPress={() => router.push('/tontine/join')}
        >
          <Text style={styles.joinButtonText}>Rejoindre une tontine</Text>
        </TouchableOpacity>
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
    padding: 24,
    paddingTop: 48,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
    marginBottom: 16,
  },
  createButton: {
    marginTop: 8,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.greenDark,
  },
  tabText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.greenDark,
  },
  list: {
    paddingHorizontal: 24,
  },
  joinButton: {
    margin: 24,
    padding: 16,
    backgroundColor: colors.surface2,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  joinButtonText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { tontineService } from '../../services/tontineService';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SecondaryButton } from '../../components/SecondaryButton';
import { IconButton } from '../../components/IconButton';
import { handleBack } from '../../utils/navigation';
import { Wallet, Briefcase, Users, BookOpen } from 'lucide-react-native';

export default function CreateTontineScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Step 1: General Info
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [theme, setTheme] = useState('epargne');
  
  // Step 2: Rules
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<'FCFA' | 'CDF'>('FCFA');
  const [frequency, setFrequency] = useState<'weekly' | 'biweekly' | 'monthly'>('monthly');
  const [maxMembers, setMaxMembers] = useState('10');
  
  const themes = [
    { id: 'epargne', label: 'Épargne', icon: <Wallet size={24} color={colors.greenDark} /> },
    { id: 'business', label: 'Business', icon: <Briefcase size={24} color={colors.greenDark} /> },
    { id: 'famille', label: 'Famille', icon: <Users size={24} color={colors.greenDark} /> },
    { id: 'education', label: 'Éducation', icon: <BookOpen size={24} color={colors.greenDark} /> },
  ];
  
  const frequencies = [
    { id: 'weekly', label: 'Hebdomadaire' },
    { id: 'biweekly', label: 'Bihebdomadaire' },
    { id: 'monthly', label: 'Mensuel' },
  ];

  const handleNext = () => {
    if (step === 1) {
      if (!name || !description) {
        Alert.alert('Erreur', 'Veuillez remplir tous les champs');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!amount || !maxMembers) {
        Alert.alert('Erreur', 'Veuillez remplir tous les champs');
        return;
      }
      setStep(3);
    }
  };

  const handleBackStep = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      handleBack(router);
    }
  };

  const handleCreate = async () => {
    setLoading(true);
    try {
      const tontine = await tontineService.createTontine({
        name,
        description,
        amount: parseInt(amount),
        currency,
        frequency,
        theme,
        maxMembers: parseInt(maxMembers),
      });
      Alert.alert('Succès', 'Tontine créée avec succès', [
        { text: 'OK', onPress: () => router.push(`/tontine/${tontine.id}`) },
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de créer la tontine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackStep}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Créer une tontine</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Progress */}
        <View style={styles.progress}>
          <View style={[styles.progressStep, step >= 1 && styles.progressStepActive]} />
          <View style={[styles.progressStep, step >= 2 && styles.progressStepActive]} />
          <View style={[styles.progressStep, step >= 3 && styles.progressStepActive]} />
        </View>

        {step === 1 && (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Informations générales</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nom de la tontine</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Épargne Famille Mbemba"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Décrivez l'objectif de cette tontine..."
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Thème</Text>
              <View style={styles.themes}>
                {themes.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    style={[
                      styles.theme,
                      theme === t.id && styles.themeActive,
                    ]}
                    onPress={() => setTheme(t.id)}
                  >
                    <Text style={styles.themeIcon}>{t.icon}</Text>
                    <Text style={styles.themeLabel}>{t.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Règles et montant</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Montant par cotisation</Text>
              <TextInput
                style={styles.input}
                placeholder="50000"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Devise</Text>
              <View style={styles.currencyOptions}>
                <TouchableOpacity
                  style={[
                    styles.currencyOption,
                    currency === 'FCFA' && styles.currencyOptionActive,
                  ]}
                  onPress={() => setCurrency('FCFA')}
                >
                  <Text style={styles.currencyLabel}>FCFA</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.currencyOption,
                    currency === 'CDF' && styles.currencyOptionActive,
                  ]}
                  onPress={() => setCurrency('CDF')}
                >
                  <Text style={styles.currencyLabel}>CDF</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Fréquence</Text>
              <View style={styles.frequencyOptions}>
                {frequencies.map((f) => (
                  <TouchableOpacity
                    key={f.id}
                    style={[
                      styles.frequencyOption,
                      frequency === f.id && styles.frequencyOptionActive,
                    ]}
                    onPress={() => setFrequency(f.id as any)}
                  >
                    <Text style={styles.frequencyLabel}>{f.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nombre maximum de membres</Text>
              <TextInput
                style={styles.input}
                placeholder="10"
                value={maxMembers}
                onChangeText={setMaxMembers}
                keyboardType="numeric"
              />
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Récapitulatif</Text>
            
            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Nom</Text>
                <Text style={styles.summaryValue}>{name}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Description</Text>
                <Text style={styles.summaryValue} numberOfLines={2}>{description}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Montant</Text>
                <Text style={styles.summaryValue}>{parseInt(amount).toLocaleString()} {currency}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Fréquence</Text>
                <Text style={styles.summaryValue}>{frequencies.find(f => f.id === frequency)?.label}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Membres max</Text>
                <Text style={styles.summaryValue}>{maxMembers}</Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.buttons}>
          {step < 3 ? (
            <>
              <SecondaryButton title="Retour" onPress={handleBackStep} />
              <PrimaryButton title="Suivant" onPress={handleNext} />
            </>
          ) : (
            <>
              <SecondaryButton title="Retour" onPress={handleBackStep} />
              <PrimaryButton title="Créer la tontine" onPress={handleCreate} loading={loading} />
            </>
          )}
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
  progress: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  progressStep: {
    flex: 1,
    height: 4,
    backgroundColor: colors.border,
    marginHorizontal: 4,
    borderRadius: 2,
  },
  progressStepActive: {
    backgroundColor: colors.greenDark,
  },
  step: {
    paddingHorizontal: 24,
  },
  stepTitle: {
    fontFamily: fonts.hammersmith,
    fontSize: 24,
    color: colors.textDark,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 24,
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
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  themes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  theme: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  themeActive: {
    borderColor: colors.greenDark,
    backgroundColor: colors.surface2,
  },
  themeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  themeLabel: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    color: colors.textDark,
    fontWeight: '500',
  },
  currencyOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  currencyOption: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  currencyOptionActive: {
    borderColor: colors.greenDark,
    backgroundColor: colors.surface2,
  },
  currencyLabel: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  frequencyOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  frequencyOption: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  frequencyOptionActive: {
    borderColor: colors.greenDark,
    backgroundColor: colors.surface2,
  },
  frequencyLabel: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    color: colors.textDark,
    fontWeight: '500',
  },
  summary: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  summaryLabel: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  summaryValue: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  buttons: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    gap: 12,
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { authService } from '../../services/authService';
import { useStore } from '../../store/useStore';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/typography';
import { PrimaryButton } from '../../components/PrimaryButton';

export default function LoginScreen() {
  const router = useRouter();
  const { setUser, setAuthenticated } = useStore();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    try {
      const user = await authService.login({ phone, password });
      setUser(user);
      setAuthenticated(true);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Erreur', 'Identifiants incorrects');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Récupération', 'Un code de récupération sera envoyé à votre numéro');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Connexion</Text>
        <Text style={styles.subtitle}>Accédez à votre espace RistoCash</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Téléphone</Text>
          <TextInput
            style={styles.input}
            placeholder="+242 05 555 1234"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity onPress={handleForgotPassword} style={styles.forgot}>
          <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        <PrimaryButton 
          title="Se connecter" 
          onPress={handleLogin}
          loading={loading}
          style={styles.button}
        />
      </View>

      <TouchableOpacity onPress={() => router.push('/(auth)/signup')} style={styles.signupLink}>
        <Text style={styles.signupText}>Pas de compte ? Créer un compte</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  header: {
    padding: 24,
    paddingTop: 48,
  },
  title: {
    fontFamily: fonts.hammersmith,
    fontSize: 28,
    color: colors.textDark,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 14,
    color: colors.textMuted,
  },
  form: {
    padding: 24,
  },
  inputGroup: {
    marginBottom: 20,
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
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  forgotText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },
  button: {
    marginTop: 8,
  },
  signupLink: {
    padding: 24,
    alignItems: 'center',
  },
  signupText: {
    fontFamily: fonts.dmSans.medium,
    fontSize: 14,
    color: colors.greenDark,
    fontWeight: '500',
  },
});

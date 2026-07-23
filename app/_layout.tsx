import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useStore } from '../store/useStore';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    HammersmithOne_400Regular: require('@expo-google-fonts/hammersmith-one/HammersmithOne_400Regular.ttf'),
    DMSans_400Regular: require('@expo-google-fonts/dm-sans/DMSans_400Regular.ttf'),
    DMSans_500Medium: require('@expo-google-fonts/dm-sans/DMSans_500Medium.ttf'),
    DMSans_700Bold: require('@expo-google-fonts/dm-sans/DMSans_700Bold.ttf'),
    DMMono_400Regular: require('@expo-google-fonts/dm-mono/DMMono_400Regular.ttf'),
    DMMono_500Medium: require('@expo-google-fonts/dm-mono/DMMono_500Medium.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="splash" options={{ headerShown: false }} />
      <Stack.Screen name="slides" options={{ headerShown: false }} />
      <Stack.Screen name="auth-choice" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
      <Stack.Screen name="verify" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/create" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/join" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/members" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/cotisations" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/tours" options={{ headerShown: false }} />
      <Stack.Screen name="tontine/draw" options={{ headerShown: false }} />
      <Stack.Screen name="member/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="cotisation/pay" options={{ headerShown: false }} />
      <Stack.Screen name="cotisation/receipt" options={{ headerShown: false }} />
    </Stack>
  );
}

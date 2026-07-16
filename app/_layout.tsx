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
      {/* Group routes are automatically included by folder structure */}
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

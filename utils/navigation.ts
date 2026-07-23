import { useRouter } from 'expo-router';

export const handleBack = (router: ReturnType<typeof useRouter>) => {
  if (router.canGoBack()) {
    router.back();
  }
};

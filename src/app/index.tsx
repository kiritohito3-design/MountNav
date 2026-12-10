import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { ambilPinTersimpan } from '@/features/auth/logic/kunci';
import { ambilProfil } from '@/features/setup/logic/setup';

export default function Penentu() {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const profil = await ambilProfil();

      if (!profil || profil.sudah_onboarding !== 1) {
        router.replace('/setup/profil');
        return;
      }

      const pin = await ambilPinTersimpan();
      router.replace(pin ? '/kunci' : '/(tabs)');
    })();
  }, [router]);

  return <View />;
}

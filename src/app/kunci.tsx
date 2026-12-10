import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { ambilPinTersimpan } from '@/features/auth/logic/kunci';
import { LayarKunci } from '@/features/auth/ui/layar-kunci';

export default function KunciRoute() {
  const router = useRouter();
  const [pin, setPin] = useState<{ salt: string; hash: string } | null>(null);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    ambilPinTersimpan().then((p) => {
      if (p) setPin(p);
      else setGagal(true);
    });
  }, []);

  if (gagal) {
    router.replace('/setup/profil');
    return null;
  }

  if (!pin) return null;

  return (
    <LayarKunci
      salt={pin.salt}
      hash={pin.hash}
      onBerhasil={() => router.replace('/(tabs)')}
    />
  );
}

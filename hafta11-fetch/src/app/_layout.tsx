import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.navy },
        headerTintColor: Colors.gold,
      }}
    >
      {/* index.tsx'te açtığın uygulamaya göre başlığı değiştir */}
      <Stack.Screen name="index" options={{ title: 'Yüksek mi, Alçak mı?' }} />
    </Stack>
  );
}

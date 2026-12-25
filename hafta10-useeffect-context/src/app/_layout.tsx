import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Bu ikisinin kendi başlığı var; Stack'inkini gizle ki iki başlık olmasın */}
      <Stack.Screen name="dukkan" options={{ headerShown: false }} />
      <Stack.Screen name="oyun" options={{ headerShown: false }} />
    </Stack>
  );
}

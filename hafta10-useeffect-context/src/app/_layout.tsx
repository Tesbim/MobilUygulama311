import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Dükkânın kendi başlığı var; Stack'inkini gizle ki iki başlık olmasın */}
      <Stack.Screen name="dukkan" options={{ headerShown: false }} />
    </Stack>
  );
}

import { Stack } from 'expo-router';

export default function RootLayout() {
  // Oyunlar tüm ekranı kullansın diye başlık gizli
  return <Stack screenOptions={{ headerShown: false }} />;
}

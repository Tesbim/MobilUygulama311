import { View } from 'react-native';
import { Link } from 'expo-router';

export default function ArenaGiris() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Link href="/arena" style={{ fontSize: 20 }}>Arenaya Gir</Link>
    </View>
  );
}

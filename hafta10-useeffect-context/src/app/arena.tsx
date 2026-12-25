import { useEffect } from 'react';
import { View, Text } from 'react-native';

export default function Arena() {
  useEffect(() => {
    console.log('Arena açıldı');
    const id = setInterval(() => console.log('Arena çalışıyor...'), 1000);

    // Temizleme: ekrandan çıkınca zamanlayıcıyı durdur
    return () => {
      clearInterval(id);
      console.log('Arena kapandı');
    };
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22 }}>Arenadasın! Konsolu izle.</Text>
    </View>
  );
}

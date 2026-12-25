import { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function EffectDemo() {
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  useEffect(() => {
    console.log('1) Her çizimden sonra');
  });

  useEffect(() => {
    console.log('2) Yalnızca ilk açılışta');
  }, []);

  useEffect(() => {
    console.log('3) Skor değişti:', score);
  }, [score]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
      <Text style={{ fontSize: 22 }}>Skor: {score} · Can: {lives}</Text>
      <Button title="Skor +10" onPress={() => setScore(score + 10)} />
      <Button title="Can -1" onPress={() => setLives(lives - 1)} />
    </View>
  );
}

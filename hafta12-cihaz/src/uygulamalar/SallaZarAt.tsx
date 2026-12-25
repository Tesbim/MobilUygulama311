import { useEffect, useRef, useState } from 'react';
import { View, Text, Vibration, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const SHAKE_LIMIT = 1.8;
const WAIT_MS = 1000;
const FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

export default function ShakeDice() {
  const [dice, setDice] = useState(1);
  const [history, setHistory] = useState<number[]>([]);
  // Ekranda görünmediği için state değil ref: değişince ekran yeniden çizilmez
  const lastShake = useRef(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      // Dururken yaklaşık 1, sallayınca 2-3
      const force = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();
      // Bekleme süresi "bir sallama = bir atış" yapar
      if (force > SHAKE_LIMIT && now - lastShake.current > WAIT_MS) {
        lastShake.current = now;
        const value = Math.floor(Math.random() * 6) + 1;
        setDice(value);
        setHistory((h) => [value, ...h].slice(0, 5));
        Vibration.vibrate(100);
      }
    });
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Zar atmak için telefonu salla</Text>
      <Text style={styles.face}>{FACES[dice - 1]}</Text>
      <Text style={styles.value}>{dice}</Text>
      <Text style={styles.history}>
        Son atışlar: {history.length > 0 ? history.join(' · ') : '-'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.navy,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  hint: { color: Colors.muted, fontSize: 18, marginBottom: 24 },
  face: { color: Colors.white, fontSize: 160, lineHeight: 180 },
  value: { color: Colors.gold, fontSize: 48, fontWeight: 'bold' },
  history: { color: Colors.white, fontSize: 18, marginTop: 32 },
});

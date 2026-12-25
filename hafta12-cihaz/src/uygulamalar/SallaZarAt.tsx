import { useEffect, useRef, useState } from 'react';
import { View, Text, Vibration, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const SHAKE_LIMIT = 1.8;
const WAIT_MS = 1000;
const ROLL_MS = 500;
const FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

export default function ShakeDice() {
  const [dice, setDice] = useState([1, 1]);
  const [rolling, setRolling] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  // Ekranda görünmediği için state değil ref: değişince ekran yeniden çizilmez
  const lastShake = useRef(0);

  const total = dice[0] + dice[1];
  // İlk açılıştaki 1-1 bir atış değil; en az bir kez atılmış olmalı
  const isDouble = !rolling && history.length > 0 && dice[0] === dice[1];

  // Sallamayı dinle ve yuvarlanmayı başlat
  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      // Dururken yaklaşık 1, sallayınca 2-3
      const force = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();
      // Bekleme süresi "bir sallama = bir atış" yapar
      if (force > SHAKE_LIMIT && now - lastShake.current > WAIT_MS) {
        lastShake.current = now;
        setRolling(true);
      }
    });
    return () => subscription.remove();
  }, []);

  // Yuvarlanma: yüzler hızla değişir, yarım saniye sonra sonuç belli olur
  useEffect(() => {
    if (!rolling) return;

    const interval = setInterval(() => setDice([rollDie(), rollDie()]), 60);
    const timeout = setTimeout(() => {
      const result = [rollDie(), rollDie()];
      setDice(result);
      setHistory((h) => [result[0] + result[1], ...h].slice(0, 5));
      setRolling(false);
      Vibration.vibrate(100);
    }, ROLL_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [rolling]);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Zar atmak için telefonu salla</Text>

      <View style={styles.diceRow}>
        <Text style={styles.face}>{FACES[dice[0] - 1]}</Text>
        <Text style={styles.face}>{FACES[dice[1] - 1]}</Text>
      </View>

      <Text style={styles.value}>{rolling ? '...' : `Toplam: ${total}`}</Text>
      <Text style={styles.double}>{isDouble ? 'Çift!' : ' '}</Text>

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
  diceRow: { flexDirection: 'row', gap: 16 },
  face: { color: Colors.white, fontSize: 120, lineHeight: 140 },
  value: { color: Colors.white, fontSize: 32, fontWeight: 'bold' },
  double: { color: Colors.gold, fontSize: 36, fontWeight: 'bold', marginTop: 8 },
  history: { color: Colors.white, fontSize: 18, marginTop: 32 },
});

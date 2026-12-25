import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const ROUND_TIME = 30;

export default function RoundTimer() {
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [running, setRunning] = useState(false);

  const finished = timeLeft === 0;
  const ticking = running && !finished;

  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [ticking]);

  const reset = () => {
    setRunning(false);
    setTimeLeft(ROUND_TIME);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Kalan Süre</Text>
      <Text style={[styles.time, timeLeft <= 5 && styles.timeDanger]}>{timeLeft}</Text>
      <Text style={styles.status}>
        {finished ? 'Süre doldu!' : ticking ? 'Tur devam ediyor' : 'Hazır'}
      </Text>

      <Pressable
        style={[styles.button, finished && styles.buttonDisabled]}
        onPress={() => setRunning(!running)}
        disabled={finished}
      >
        <Text style={styles.buttonText}>{ticking ? 'Durdur' : 'Başlat'}</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.buttonSecondary]} onPress={reset}>
        <Text style={styles.buttonText}>Sıfırla</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  label: { color: Colors.muted, fontSize: 18, textAlign: 'center' },
  time: { color: Colors.gold, fontSize: 96, fontWeight: 'bold', textAlign: 'center' },
  timeDanger: { color: Colors.danger },
  status: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 32 },
  button: { backgroundColor: Colors.gold, padding: 16, borderRadius: 12, marginBottom: 12 },
  buttonSecondary: { backgroundColor: Colors.navyLight },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

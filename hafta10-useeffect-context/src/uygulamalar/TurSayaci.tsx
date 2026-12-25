import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const DURATIONS = [15, 30, 60];

export default function RoundTimer() {
  const [duration, setDuration] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30);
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
    setTimeLeft(duration);
  };

  // Kendin dene 1: tur süresini seç
  const selectDuration = (seconds: number) => {
    setRunning(false);
    setDuration(seconds);
    setTimeLeft(seconds);
  };

  // Kendin dene 2: sayacı sıfırla ve hemen başlat
  const newRound = () => {
    setTimeLeft(duration);
    setRunning(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.durations}>
        {DURATIONS.map((d) => (
          <Pressable
            key={d}
            style={[
              styles.duration,
              d === duration && styles.durationActive,
              ticking && styles.buttonDisabled,
            ]}
            onPress={() => selectDuration(d)}
            disabled={ticking}
          >
            <Text style={styles.buttonText}>{d} sn</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Kalan Süre</Text>
      <Text style={[styles.time, timeLeft <= 5 && styles.timeDanger]}>{timeLeft}</Text>
      <Text style={styles.status}>
        {finished ? 'Süre doldu!' : ticking ? 'Tur devam ediyor' : 'Hazır'}
      </Text>

      {finished ? (
        <Pressable style={styles.button} onPress={newRound}>
          <Text style={styles.buttonText}>Yeni tur</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.button} onPress={() => setRunning(!running)}>
          <Text style={styles.buttonText}>{ticking ? 'Durdur' : 'Başlat'}</Text>
        </Pressable>
      )}

      <Pressable style={[styles.button, styles.buttonSecondary]} onPress={reset}>
        <Text style={styles.buttonText}>Sıfırla</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  durations: { flexDirection: 'row', gap: 8, marginBottom: 32 },
  duration: { flex: 1, backgroundColor: Colors.navyLight, padding: 12, borderRadius: 10 },
  durationActive: { backgroundColor: Colors.blue },
  label: { color: Colors.muted, fontSize: 18, textAlign: 'center' },
  time: { color: Colors.gold, fontSize: 96, fontWeight: 'bold', textAlign: 'center' },
  timeDanger: { color: Colors.danger },
  status: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 32 },
  button: { backgroundColor: Colors.gold, padding: 16, borderRadius: 12, marginBottom: 12 },
  buttonSecondary: { backgroundColor: Colors.navyLight },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

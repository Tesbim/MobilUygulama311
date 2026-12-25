import { useEffect, useState } from 'react';
import { View, Text, Pressable, Platform, useWindowDimensions, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const BALL = 40;
const COIN = 30;
const TRAP = 36;
const DURATION = 30;
const SPEED = 12;

type Position = { x: number; y: number };

// Değeri iki sınır arasında tutar; top ekrandan taşmaz
function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function randomPosition(width: number, height: number, size: number): Position {
  return {
    x: Math.random() * (width - size),
    // 110: üstteki yazıların altına çıkmasın
    y: 110 + Math.random() * (height - size - 110),
  };
}

// Merkezler arası mesafe yarıçapların toplamından küçükse iki daire değiyordur
function touches(a: Position, aSize: number, b: Position, bSize: number) {
  const dx = a.x + aSize / 2 - (b.x + bSize / 2);
  const dy = a.y + aSize / 2 - (b.y + bSize / 2);
  return Math.sqrt(dx * dx + dy * dy) < (aSize + bSize) / 2;
}

export default function TiltGame() {
  const { width, height } = useWindowDimensions();
  const [ball, setBall] = useState<Position>({
    x: width / 2 - BALL / 2,
    y: height / 2 - BALL / 2,
  });
  const [coin, setCoin] = useState<Position>(() => randomPosition(width, height, COIN));
  const [trap, setTrap] = useState<Position>(() => randomPosition(width, height, TRAP));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DURATION);

  const finished = timeLeft === 0;

  // Geri sayım (10. haftadaki tur sayacı)
  useEffect(() => {
    if (finished) return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [finished]);

  // Her ölçümde topu eğim kadar ilerlet; süre bitince abonelik kapanır ve top durur
  useEffect(() => {
    if (finished) return;
    // Android ile iOS'ta ivmeölçerin işareti ters
    const sign = Platform.OS === 'android' ? -1 : 1;
    Accelerometer.setUpdateInterval(16);
    const subscription = Accelerometer.addListener(({ x, y }) => {
      setBall((prev) => ({
        x: clamp(prev.x + x * sign * SPEED, 0, width - BALL),
        y: clamp(prev.y - y * sign * SPEED, 0, height - BALL),
      }));
    });
    return () => subscription.remove();
  }, [width, height, finished]);

  // Para: skor artar, para yer değiştirir
  useEffect(() => {
    if (touches(ball, BALL, coin, COIN)) {
      setScore((s) => s + 1);
      setCoin(randomPosition(width, height, COIN));
    }
  }, [ball, coin, width, height]);

  // Tuzak: skor sıfırlanır, tuzak yer değiştirir
  useEffect(() => {
    if (touches(ball, BALL, trap, TRAP)) {
      setScore(0);
      setTrap(randomPosition(width, height, TRAP));
    }
  }, [ball, trap, width, height]);

  const restart = () => {
    setBall({ x: width / 2 - BALL / 2, y: height / 2 - BALL / 2 });
    setCoin(randomPosition(width, height, COIN));
    setTrap(randomPosition(width, height, TRAP));
    setScore(0);
    setTimeLeft(DURATION);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.score}>
        Altın: {score} · Süre: {timeLeft}
      </Text>
      <View style={[styles.trap, { left: trap.x, top: trap.y }]} />
      <View style={[styles.coin, { left: coin.x, top: coin.y }]} />
      <View style={[styles.ball, { left: ball.x, top: ball.y }]} />

      {finished && (
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>Süre doldu! Skor: {score}</Text>
          <Pressable style={styles.button} onPress={restart}>
            <Text style={styles.buttonText}>Tekrar Oyna</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy },
  score: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    color: Colors.gold,
    fontSize: 24,
    fontWeight: 'bold',
  },
  ball: {
    position: 'absolute',
    width: BALL,
    height: BALL,
    borderRadius: BALL / 2,
    backgroundColor: Colors.white,
  },
  coin: {
    position: 'absolute',
    width: COIN,
    height: COIN,
    borderRadius: COIN / 2,
    backgroundColor: Colors.gold,
  },
  trap: {
    position: 'absolute',
    width: TRAP,
    height: TRAP,
    borderRadius: TRAP / 2,
    backgroundColor: Colors.danger,
  },
  // Tüm ekranı kaplayan yarı saydam katman
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  overlayText: { color: Colors.white, fontSize: 26, fontWeight: 'bold' },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
});

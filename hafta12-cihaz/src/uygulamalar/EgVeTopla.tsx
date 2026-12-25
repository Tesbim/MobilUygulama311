import { useEffect, useState } from 'react';
import { View, Text, Platform, useWindowDimensions, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const BALL = 40;
const COIN = 30;
const SPEED = 12;

type Position = { x: number; y: number };

// Değeri iki sınır arasında tutar; top ekrandan taşmaz
function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function randomPosition(width: number, height: number): Position {
  return {
    x: Math.random() * (width - COIN),
    // 80: para skor yazısının altına çıkmasın
    y: 80 + Math.random() * (height - COIN - 80),
  };
}

export default function TiltGame() {
  const { width, height } = useWindowDimensions();
  const [ball, setBall] = useState<Position>({
    x: width / 2 - BALL / 2,
    y: height / 2 - BALL / 2,
  });
  const [coin, setCoin] = useState<Position>(() => randomPosition(width, height));
  const [score, setScore] = useState(0);

  // Her ölçümde topu eğim kadar ilerlet
  useEffect(() => {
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
  }, [width, height]);

  // Merkezler arası mesafe yarıçapların toplamından küçükse top paraya değmiştir
  useEffect(() => {
    const dx = ball.x + BALL / 2 - (coin.x + COIN / 2);
    const dy = ball.y + BALL / 2 - (coin.y + COIN / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < (BALL + COIN) / 2) {
      setScore((s) => s + 1);
      setCoin(randomPosition(width, height));
    }
  }, [ball, coin, width, height]);

  return (
    <View style={styles.container}>
      <Text style={styles.score}>Altın: {score}</Text>
      <View style={[styles.coin, { left: coin.x, top: coin.y }]} />
      <View style={[styles.ball, { left: ball.x, top: ball.y }]} />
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
});

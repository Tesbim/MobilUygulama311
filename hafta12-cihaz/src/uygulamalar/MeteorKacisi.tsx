import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Platform,
  Vibration,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const SHIP = 50;
const SHIP_BOTTOM = 90; // geminin alt kenardan uzaklığı
const SHIP_SPEED = 14;
const METEOR = 36;
const FALL_SPEED = 5; // her adımda kaç piksel düşer
const TICK_MS = 16;

type Meteor = { id: number; x: number; y: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function MeteorEscape() {
  const { width, height } = useWindowDimensions();
  const [shipX, setShipX] = useState(width / 2 - SHIP / 2);
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  // Her meteora farklı key vermek için sayaç
  const nextId = useRef(0);

  const shipY = height - SHIP_BOTTOM - SHIP;

  // Gemi: yalnızca x ekseninde hareket eder
  useEffect(() => {
    if (gameOver) return;
    // Android ile iOS'ta ivmeölçerin işareti ters
    const sign = Platform.OS === 'android' ? -1 : 1;
    Accelerometer.setUpdateInterval(TICK_MS);
    const subscription = Accelerometer.addListener(({ x }) => {
      setShipX((prev) => clamp(prev + x * sign * SHIP_SPEED, 0, width - SHIP));
    });
    return () => subscription.remove();
  }, [width, gameOver]);

  // Her saniye: süreyi artır, üstte rastgele bir yerde yeni meteor oluştur
  useEffect(() => {
    if (gameOver) return;
    const id = setInterval(() => {
      nextId.current += 1;
      const meteor = { id: nextId.current, x: Math.random() * (width - METEOR), y: -METEOR };
      setMeteors((list) => [...list, meteor]);
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [width, gameOver]);

  // Düşme: top değerini artır, ekranın altından çıkanları listeden sil
  useEffect(() => {
    if (gameOver) return;
    const id = setInterval(() => {
      setMeteors((list) =>
        list.map((m) => ({ ...m, y: m.y + FALL_SPEED })).filter((m) => m.y < height)
      );
    }, TICK_MS);
    return () => clearInterval(id);
  }, [height, gameOver]);

  // Çarpışma: merkezler arası mesafe yarıçapların toplamından küçükse
  useEffect(() => {
    if (gameOver) return;
    const hit = meteors.some((m) => {
      const dx = m.x + METEOR / 2 - (shipX + SHIP / 2);
      const dy = m.y + METEOR / 2 - (shipY + SHIP / 2);
      return Math.sqrt(dx * dx + dy * dy) < (METEOR + SHIP) / 2;
    });
    if (hit) {
      setGameOver(true);
      Vibration.vibrate(400);
    }
  }, [meteors, shipX, shipY, gameOver]);

  const restart = () => {
    setShipX(width / 2 - SHIP / 2);
    setMeteors([]);
    setSeconds(0);
    setGameOver(false);
  };

  return (
    <View style={styles.container}>
      {meteors.map((m) => (
        <View key={m.id} style={[styles.meteor, { left: m.x, top: m.y }]} />
      ))}
      <View style={[styles.ship, { left: shipX, top: shipY }]}>
        <Text style={styles.shipIcon}>🚀</Text>
      </View>
      <Text style={styles.time}>Süre: {seconds} sn</Text>

      {gameOver && (
        <View style={styles.overlay}>
          <Text style={styles.title}>Gemi vuruldu!</Text>
          <Text style={styles.result}>{seconds} saniye hayatta kaldın.</Text>
          <Pressable style={styles.button} onPress={restart}>
            <Text style={styles.buttonText}>Yeniden Oyna</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, overflow: 'hidden' },
  time: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    color: Colors.gold,
    fontSize: 24,
    fontWeight: 'bold',
  },
  meteor: {
    position: 'absolute',
    width: METEOR,
    height: METEOR,
    borderRadius: METEOR / 2,
    backgroundColor: Colors.danger,
  },
  ship: {
    position: 'absolute',
    width: SHIP,
    height: SHIP,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Roket simgesi sağ üste bakıyor; döndürünce yukarı bakar
  shipIcon: { fontSize: 36, transform: [{ rotate: '-45deg' }] },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  title: { color: Colors.danger, fontSize: 32, fontWeight: 'bold' },
  result: { color: Colors.white, fontSize: 20 },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
});

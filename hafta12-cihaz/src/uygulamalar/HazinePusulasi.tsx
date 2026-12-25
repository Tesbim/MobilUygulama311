import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, Vibration, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import { Colors } from '@/constants/Colors';

const FOUND_DISTANCE = 10;
// Aramaya hazinenin dibinden başlanmasın
const START_DISTANCE = 20;

type Point = { latitude: number; longitude: number };

// ready: hazine yok, hidden: gömüldü ve mesafe gizli, searching: aranıyor, found: bulundu
type Phase = 'ready' | 'hidden' | 'searching' | 'found';

// Haversine formülü: iki konum arasındaki mesafe (metre)
function distanceInMeters(a: Point, b: Point) {
  const R = 6371000;
  const toRad = (degree: number) => (degree * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Mesafeyi oyunun diline çevirir
function hint(distance: number) {
  if (distance < 30) return { text: 'Çok sıcak!', color: Colors.danger };
  if (distance < 100) return { text: 'Ilık', color: Colors.gold };
  return { text: 'Soğuk', color: Colors.blue };
}

export default function TreasureHunt() {
  const [permission, setPermission] = useState<'waiting' | 'granted' | 'denied'>('waiting');
  const [position, setPosition] = useState<Point | null>(null);
  const [treasure, setTreasure] = useState<Point | null>(null);
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<Phase>('ready');
  const [seconds, setSeconds] = useState(0);
  // Aramanın başladığı an; ekranda görünmediği için ref
  const startedAt = useRef(0);

  const distance = position && treasure ? distanceInMeters(position, treasure) : null;

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let ignore = false;

    async function startWatching() {
      try {
        const result = await Location.requestForegroundPermissionsAsync();
        if (ignore) return;
        if (result.status !== 'granted') {
          setPermission('denied');
          return;
        }
        setPermission('granted');

        // Cihaz en az 1 metre hareket edince yeni konum gelir
        subscription = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 1 },
          (location) => {
            setPosition({
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            });
          }
        );
        // Abonelik oluşurken ekrandan çıkıldıysa hemen kapat
        if (ignore) subscription.remove();
      } catch {
        // Örneğin telefonun konum özelliği kapalı
        if (!ignore) setError(true);
      }
    }

    startWatching();
    return () => {
      ignore = true;
      subscription?.remove();
    };
  }, []);

  // Ararken hazineye yeterince yaklaşınca oyun biter
  useEffect(() => {
    if (phase !== 'searching' || distance === null || distance >= FOUND_DISTANCE) return;
    setSeconds(Math.round((Date.now() - startedAt.current) / 1000));
    setPhase('found');
    Vibration.vibrate(400);
  }, [phase, distance]);

  if (permission === 'denied') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          Konum izni verilmedi. Telefonun ayarlarından izin verebilirsin.
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          Konum alınamadı. Telefonun konum özelliğini açıp uygulamayı yenile.
        </Text>
      </View>
    );
  }

  if (!position) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.gold} />
        <Text style={styles.text}>Konum alınıyor...</Text>
      </View>
    );
  }

  const bury = () => {
    setTreasure(position);
    setPhase('hidden');
  };

  const startSearch = () => {
    startedAt.current = Date.now();
    setPhase('searching');
  };

  const newGame = () => {
    setTreasure(null);
    setPhase('ready');
  };

  if (phase === 'hidden') {
    const tooClose = distance !== null && distance < START_DISTANCE;
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Hazine gömüldü!</Text>
        <Text style={styles.text}>
          {tooClose
            ? `Önce hazineden en az ${START_DISTANCE} metre uzaklaş.`
            : 'Şimdi telefonu diğer oyuncuya ver.'}
        </Text>
        <Pressable
          style={[styles.button, tooClose && styles.disabled]}
          onPress={startSearch}
          disabled={tooClose}
        >
          <Text style={styles.buttonText}>Aramaya Başla</Text>
        </Pressable>
      </View>
    );
  }

  if (phase === 'searching' && distance !== null) {
    const current = hint(distance);
    return (
      <View style={styles.container}>
        <Text style={[styles.title, { color: current.color }]}>{current.text}</Text>
        <Text style={styles.distance}>{Math.round(distance)} m</Text>
      </View>
    );
  }

  if (phase === 'found') {
    return (
      <View style={styles.container}>
        <Text style={[styles.title, { color: Colors.success }]}>Hazineyi buldun!</Text>
        <Text style={styles.text}>{seconds} saniyede buldun.</Text>
        <Pressable style={styles.button} onPress={newGame}>
          <Text style={styles.buttonText}>Yeni Oyun</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.coords}>
        {position.latitude.toFixed(5)}, {position.longitude.toFixed(5)}
      </Text>
      <Text style={styles.text}>
        1. oyuncu: Hazineyi bir yere göm, uzaklaş ve telefonu arkadaşına ver.
      </Text>
      <Pressable style={styles.button} onPress={bury}>
        <Text style={styles.buttonText}>Hazineyi Buraya Göm</Text>
      </Pressable>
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
    gap: 12,
  },
  text: { color: Colors.white, fontSize: 18, textAlign: 'center' },
  coords: { color: Colors.muted, fontSize: 16 },
  title: { color: Colors.gold, fontSize: 36, fontWeight: 'bold', textAlign: 'center' },
  distance: { color: Colors.white, fontSize: 64, fontWeight: 'bold' },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 24,
  },
  disabled: { opacity: 0.4 },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
});

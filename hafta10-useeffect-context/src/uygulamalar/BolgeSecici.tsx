import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { regions, type Region } from '@/data/regions';

const TRAVEL_TIME = 3;

export default function RegionSelect() {
  const [selectedId, setSelectedId] = useState(1);
  const [region, setRegion] = useState<Region | null>(null);
  const [loading, setLoading] = useState(true);
  // null: yolculuk yok, 3-2-1: yolda, 0: varıldı
  const [travelLeft, setTravelLeft] = useState<number | null>(null);

  const travelling = travelLeft !== null && travelLeft > 0;

  const selectRegion = (id: number) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setRegion(null);
    setLoading(true);
    setTravelLeft(null); // başka bölge seçilince yolculuk iptal
  };

  useEffect(() => {
    console.log('Yükleme başladı:', selectedId);

    // Gerçek veri 11. haftada internetten gelecek; şimdilik 1,5 sn gecikme
    const timer = setTimeout(() => {
      const found = regions.find((r) => r.id === selectedId) ?? null;
      setRegion(found);
      setLoading(false);
      console.log('Yükleme bitti:', selectedId);
    }, 1500);

    return () => {
      clearTimeout(timer);
      console.log('Yükleme iptal edildi:', selectedId);
    };
  }, [selectedId]);

  // Kendin dene 1: yolculuk geri sayımı (Tur Sayacı'ndaki yöntem)
  useEffect(() => {
    if (!travelling) return;
    const id = setInterval(() => {
      setTravelLeft((t) => (t === null ? null : t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [travelling]);

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {regions.map((r) => {
          const active = r.id === selectedId;
          return (
            <Pressable
              key={r.id}
              style={[styles.tab, active && styles.tabActive]}
              onPress={() => selectRegion(r.id)}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{r.name}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.card}>
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={Colors.gold} />
            <Text style={styles.loadingText}>Bölge yükleniyor...</Text>
          </View>
        )}
        {region && (
          <View>
            <Text style={styles.name}>
              {region.name}
              {/* Kendin dene 2: 10'dan fazla düşman varsa uyar */}
              {region.enemies > 10 && <Text style={styles.danger}> Tehlikeli</Text>}
            </Text>
            <Text style={styles.info}>Hava: {region.weather}</Text>
            <Text style={styles.info}>Düşman sayısı: {region.enemies}</Text>
            <Text style={styles.description}>{region.description}</Text>

            {travelLeft === 0 ? (
              <Text style={styles.arrived}>Bölgeye vardın!</Text>
            ) : (
              <Pressable
                style={[styles.button, travelling && styles.buttonDisabled]}
                onPress={() => setTravelLeft(TRAVEL_TIME)}
                disabled={travelling}
              >
                <Text style={styles.buttonText}>
                  {travelling ? `Yolculuk... ${travelLeft}` : 'Bu bölgeye git'}
                </Text>
              </Pressable>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16, paddingTop: 64 },
  tabs: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  tab: { flex: 1, padding: 10, borderRadius: 10, backgroundColor: Colors.white },
  tabActive: { backgroundColor: Colors.navy },
  tabText: { textAlign: 'center', color: Colors.navy, fontWeight: 'bold' },
  tabTextActive: { color: Colors.gold },
  card: { backgroundColor: Colors.white, borderRadius: 12, padding: 24, minHeight: 200, justifyContent: 'center' },
  center: { alignItems: 'center' },
  loadingText: { marginTop: 12, color: Colors.muted },
  name: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  info: { fontSize: 17, marginBottom: 6 },
  description: { fontSize: 16, fontStyle: 'italic', color: Colors.mutedDark, marginTop: 12 },
  danger: { fontSize: 16, color: Colors.danger },
  button: { backgroundColor: Colors.navy, padding: 14, borderRadius: 10, marginTop: 20 },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: Colors.gold, fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  arrived: { color: Colors.success, fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
});

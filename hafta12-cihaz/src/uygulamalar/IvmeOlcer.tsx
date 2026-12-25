import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';

export default function SensorReadings() {
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    // Her 100 milisaniyede bir ölçüm (saniyede 10)
    Accelerometer.setUpdateInterval(100);
    const subscription = Accelerometer.addListener((measurement) => {
      setData({ x: measurement.x, y: measurement.y, z: measurement.z });
    });
    // Ekrandan çıkınca aboneliği kapat; yoksa sensör çalışmaya devam eder
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>İvmeölçer</Text>
      <Text style={styles.value}>x: {data.x.toFixed(2)}</Text>
      <Text style={styles.value}>y: {data.y.toFixed(2)}</Text>
      <Text style={styles.value}>z: {data.z.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  value: { fontSize: 28, fontVariant: ['tabular-nums'] },
});

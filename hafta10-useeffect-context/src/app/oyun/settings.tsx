import { View, Text, Switch, Pressable, StyleSheet } from 'react-native';
import { useSettings, type Difficulty } from '@/context/SettingsContext';
import { Colors } from '@/constants/Colors';

const DIFFICULTIES: Difficulty[] = ['Kolay', 'Orta', 'Zor'];

export default function Settings() {
  const { soundOn, difficulty, setSoundOn, setDifficulty } = useSettings();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Ses</Text>
        <Switch value={soundOn} onValueChange={setSoundOn} />
      </View>

      <Text style={styles.label}>Zorluk</Text>
      <View style={styles.options}>
        {DIFFICULTIES.map((d) => {
          const active = d === difficulty;
          return (
            <Pressable
              key={d}
              style={[styles.option, active && styles.optionActive]}
              onPress={() => setDifficulty(d)}
            >
              <Text style={[styles.optionText, active && styles.optionTextActive]}>{d}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  label: { fontSize: 18, fontWeight: 'bold' },
  options: { flexDirection: 'row', gap: 8, marginTop: 12 },
  option: { flex: 1, backgroundColor: Colors.white, padding: 14, borderRadius: 10 },
  optionActive: { backgroundColor: Colors.navy },
  optionText: { textAlign: 'center', fontSize: 16, fontWeight: 'bold', color: Colors.navy },
  optionTextActive: { color: Colors.gold },
});

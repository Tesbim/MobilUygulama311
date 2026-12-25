import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export type Category = {
  id: number;
  name: string;
};

type CategoryResponse = {
  trivia_categories: Category[];
};

type Props = {
  onSelect: (category: Category) => void;
};

// Kategoriler.tsx ile aynı kalıp; satıra dokununca seçimi üst bileşene bildirir
export default function KategoriSec({ onSelect }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        const response = await fetch('https://opentdb.com/api_category.php');
        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
        const data: CategoryResponse = await response.json();
        if (!ignore) setCategories(data.trivia_categories);
      } catch {
        if (!ignore) setError('Kategoriler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCategories();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.gold} />
        <Text style={styles.text}>Kategoriler yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.row} onPress={retry}>
          <Text style={styles.text}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={categories}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={<Text style={styles.title}>Kategori seç</Text>}
      renderItem={({ item }) => (
        <Pressable style={styles.row} onPress={() => onSelect(item)}>
          <Text style={styles.text}>{item.name}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: Colors.navy,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 24,
  },
  list: { flex: 1, backgroundColor: Colors.navy },
  content: { padding: 16 },
  title: { color: Colors.gold, fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  row: { backgroundColor: Colors.navyLight, padding: 16, borderRadius: 12, marginBottom: 8 },
  text: { color: Colors.white, fontSize: 17 },
  error: { color: Colors.danger, fontSize: 16, textAlign: 'center' },
});

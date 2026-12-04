import { FlatList, Text, View } from 'react-native';

const dusmanlar = [
    { id: 1, ad: 'Goblin' },
    { id: 2, ad: 'İskelet Savaşçı' },
    { id: 3, ad: 'Kara Büyücü' },
    { id: 4, ad: 'Ejderha' },
];

export default function DusmanListesi() {
    return (
        <FlatList
            style={{ marginTop: 60, paddingHorizontal: 16 }}
            data={dusmanlar}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <Text style={{ padding: 14, fontSize: 18 }}>{item.ad}</Text>}
            // Listenin en üstü — listeyle birlikte kayar
            ListHeaderComponent={<Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 8 }}>Düşmanlar</Text>}
            // Liste boşken gösterilir
            ListEmptyComponent={<Text style={{ padding: 14, color: 'gray' }}>Bu bölümde düşman yok.</Text>}
            // Satırların arası — buraya bileşen (fonksiyon) verilir
            ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#ddd' }} />}
        />
    );
}
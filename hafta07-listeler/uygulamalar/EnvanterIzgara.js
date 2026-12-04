import { FlatList, Text, View } from 'react-native';

const karakterler = [
    { id: 1, ad: '⚔️ Savaşçı' },
    { id: 2, ad: '🔮 Büyücü' },
    { id: 3, ad: '🏹 Okçu' },
    { id: 4, ad: '💚 Şifacı' },
    { id: 5, ad: '🗡️ Suikastçı' },
];

const esyalar = [
    { id: 1, ad: 'Ejder Kılıcı' },
    { id: 2, ad: 'Demir Zırh' },
    { id: 3, ad: 'Can Şişesi' },
    { id: 4, ad: 'Mana Şişesi' },
    { id: 5, ad: 'Elf Pelerini' },
    { id: 6, ad: 'Ateş Asası' },
];

export default function EnvanterIzgara() {
    return (
        <View style={{ flex: 1, paddingTop: 60, paddingHorizontal: 10 }}>
            <Text style={{ fontSize: 22, fontWeight: 'bold', margin: 6 }}>Karakter Seç</Text>

            {/* Yatay liste */}
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ flexGrow: 0 }}
                data={karakterler}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <View style={{ padding: 16, margin: 6, backgroundColor: '#1c2b45', borderRadius: 12 }}>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>{item.ad}</Text>
                    </View>
                )}
            />

            <Text style={{ fontSize: 22, fontWeight: 'bold', margin: 6, marginTop: 20 }}>Envanter</Text>

            {/* Sütunlu liste — her kart flex: 1 ile sütunu paylaşır */}
            <FlatList
                numColumns={2}
                data={esyalar}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <View style={{ flex: 1, margin: 6, padding: 16, backgroundColor: '#eef3ff', borderRadius: 10 }}>
                        <Text>{item.ad}</Text>
                    </View>
                )}
            />
        </View>
    );
}
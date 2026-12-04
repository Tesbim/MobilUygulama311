import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, SectionList, FlatList } from 'react-native';

// Kategorili ürünler: her ürünün adı ve altın fiyatı
const magaza = [
    {
        title: '⚔️ Silahlar',
        data: [
            { id: 's1', ad: 'Ejder Kılıcı', fiyat: 250 },
            { id: 's2', ad: 'Gölge Hançeri', fiyat: 120 },
            { id: 's3', ad: 'Ateş Asası', fiyat: 300 },
        ],
    },
    {
        title: '🛡️ Zırhlar',
        data: [
            { id: 'z1', ad: 'Demir Zırh', fiyat: 180 },
            { id: 'z2', ad: 'Elf Pelerini', fiyat: 140 },
        ],
    },
    {
        title: '🧪 Şişeler',
        data: [
            { id: 'p1', ad: 'Can Şişesi', fiyat: 40 },
            { id: 'p2', ad: 'Mana Şişesi', fiyat: 50 },
        ],
    },
];

export default function OyunMagazasi() {
    const [altin, setAltin] = useState(500); // başlangıç 500
    const [canta, setCanta] = useState([]);

    function satinAl(urun) {
        if (altin < urun.fiyat) {
            return;
        }
        setAltin(altin - urun.fiyat);
        // Aynı üründen birden fazla alınabilir, bu yüzden çantada ayrı bir anahtar veriyoruz
        setCanta([...canta, { ...urun, cantaId: String(Date.now()) + Math.random() }]);
    }

    return (
        <View style={styles.ekran}>
            {/* Üstte altın */}
            <View style={styles.ustBar}>
                <Text style={styles.baslik}>Mağaza</Text>
                <Text style={styles.altin}>🪙 {altin} altın</Text>
            </View>

            {/* Kategorili mağaza — SectionList */}
            <SectionList
                style={styles.magazaListe}
                sections={magaza}
                keyExtractor={(item) => item.id}
                renderSectionHeader={({ section }) => (
                    <Text style={styles.bolumBaslik}>{section.title}</Text>
                )}
                renderItem={({ item }) => {
                    const yetmiyor = altin < item.fiyat;
                    return (
                        <View style={styles.urun}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.urunAd}>{item.ad}</Text>
                                <Text style={styles.urunFiyat}>{item.fiyat} altın</Text>
                            </View>
                            <Pressable
                                onPress={() => satinAl(item)}
                                disabled={yetmiyor}
                                style={({ pressed }) => [
                                    styles.satinAl,
                                    pressed && { opacity: 0.7 },
                                    yetmiyor && styles.pasif,
                                ]}
                            >
                                <Text style={styles.satinAlYazi}>Satın Al</Text>
                            </Pressable>
                        </View>
                    );
                }}
            />

            {/* Çantam — FlatList */}
            <View style={styles.cantaAlan}>
                <Text style={styles.cantaBaslik}>🎒 Çantam ({canta.length})</Text>
                <FlatList
                    data={canta}
                    keyExtractor={(item) => item.cantaId}
                    renderItem={({ item }) => (
                        <Text style={styles.cantaEsya}>• {item.ad}</Text>
                    )}
                    ListEmptyComponent={<Text style={styles.bos}>Çantan boş. Bir şeyler satın al!</Text>}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    ekran: { flex: 1, backgroundColor: '#14213d', paddingTop: 60, paddingHorizontal: 16 },
    ustBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    baslik: { color: 'white', fontSize: 26, fontWeight: 'bold' },
    altin: { color: '#ffd166', fontSize: 18, fontWeight: 'bold' },
    magazaListe: { flex: 3 },
    bolumBaslik: { color: '#9fb6d4', fontSize: 18, fontWeight: 'bold', backgroundColor: '#14213d', paddingVertical: 8 },
    urun: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1c2b45', padding: 14, borderRadius: 10, marginBottom: 8 },
    urunAd: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    urunFiyat: { color: '#ffd166', marginTop: 2 },
    satinAl: { backgroundColor: '#22a06b', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
    satinAlYazi: { color: 'white', fontWeight: 'bold' },
    pasif: { opacity: 0.35 },
    cantaAlan: { flex: 2, backgroundColor: 'white', borderRadius: 14, padding: 14, marginTop: 8, marginBottom: 24 },
    cantaBaslik: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
    cantaEsya: { fontSize: 16, paddingVertical: 4 },
    bos: { color: 'gray', textAlign: 'center', marginTop: 16 },
});
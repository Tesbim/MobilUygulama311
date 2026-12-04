import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, FlatList } from 'react-native';

// Adım 1 — Veri
const esyalar = [
    { id: 1, ad: 'Ejder Kılıcı', tur: 'Silah', adet: 1 },
    { id: 2, ad: 'Gölge Hançeri', tur: 'Silah', adet: 2 },
    { id: 3, ad: 'Ateş Asası', tur: 'Silah', adet: 1 },
    { id: 4, ad: 'Demir Zırh', tur: 'Zırh', adet: 1 },
    { id: 5, ad: 'Elf Pelerini', tur: 'Zırh', adet: 1 },
    { id: 6, ad: 'Ejder Kalkanı', tur: 'Zırh', adet: 1 },
    { id: 7, ad: 'Can Şişesi', tur: 'Şişe', adet: 5 },
    { id: 8, ad: 'Mana Şişesi', tur: 'Şişe', adet: 3 },
    { id: 9, ad: 'Hız Şişesi', tur: 'Şişe', adet: 2 },
];

const turler = ['Tümü', 'Silah', 'Zırh', 'Şişe'];

export default function AranabilirEnvanter() {
    // Adım 2 — İki state ve filtreleme
    const [arama, setArama] = useState('');
    const [seciliTur, setSeciliTur] = useState('Tümü');

    const sonuclar = esyalar.filter((e) => {
        const turUyuyor = seciliTur === 'Tümü' || e.tur === seciliTur;
        const adUyuyor = e.ad.toLowerCase().includes(arama.toLowerCase());
        return turUyuyor && adUyuyor;
    });

    // Adım 3 — Arama kutusu ve tür butonları
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}>Envanter</Text>

            {/* Kendin dene 2 — Arama kutusu + × temizle butonu */}
            <View style={styles.aramaSatir}>
                <TextInput
                    value={arama}
                    onChangeText={setArama}
                    placeholder="Eşya ara..."
                    style={[styles.arama, { flex: 1 }]}
                />
                {arama !== '' && (
                    <Pressable onPress={() => setArama('')} style={styles.temizle}>
                        <Text style={styles.temizleYazi}>×</Text>
                    </Pressable>
                )}
            </View>

            <View style={styles.turlar}>
                {turler.map((t) => (
                    <Pressable
                        key={t}
                        onPress={() => setSeciliTur(t)}
                        style={[styles.tur, seciliTur === t && styles.seciliTur]}
                    >
                        <Text style={[styles.turYazi, seciliTur === t && styles.seciliTurYazi]}>{t}</Text>
                    </Pressable>
                ))}
            </View>

            <Text style={styles.sayac}>{sonuclar.length} eşya bulundu</Text>

            {/* Adım 4 — İki sütunlu FlatList */}
            <FlatList
                data={sonuclar}
                keyExtractor={(item) => String(item.id)}
                numColumns={2}
                renderItem={({ item }) => (
                    <View style={styles.kart}>
                        <Text style={styles.kartAd}>{item.ad}</Text>
                        <Text style={styles.kartTur}>{item.tur}</Text>
                        <Text style={styles.kartAdet}>x{item.adet}</Text>
                        {/* Kendin dene 1 — Adedi 1 olanlara uyarı */}
                        {item.adet === 1 && <Text style={styles.sonAdet}>Son 1 adet!</Text>}
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.bos}>Aradığın eşya bulunamadı.</Text>}
            />
        </View>
    );
}

// Adım 5 — Stiller
const styles = StyleSheet.create({
    ekran: { flex: 1, backgroundColor: '#14213d', paddingTop: 60, paddingHorizontal: 12 },
    baslik: { fontSize: 26, fontWeight: 'bold', color: 'white', marginBottom: 12 },
    arama: { backgroundColor: 'white', borderRadius: 10, padding: 12, fontSize: 16 },
    turlar: { flexDirection: 'row', gap: 8, marginVertical: 12 },
    tur: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: '#9fb6d4' },
    seciliTur: { backgroundColor: '#e2a400', borderColor: '#e2a400' },
    turYazi: { color: '#9fb6d4', fontWeight: 'bold' },
    seciliTurYazi: { color: '#14213d' },
    sayac: { color: '#9fb6d4', marginBottom: 8 },
    kart: { flex: 1, margin: 6, padding: 16, backgroundColor: '#1c2b45', borderRadius: 12 },
    kartAd: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    kartTur: { color: '#9fb6d4', marginTop: 4 },
    kartAdet: { color: '#e2a400', fontSize: 18, fontWeight: 'bold', marginTop: 8, textAlign: 'right' },
    bos: { color: 'white', textAlign: 'center', marginTop: 40, fontSize: 16 },
    // Kendin dene stilleri
    sonAdet: { color: '#ff8a80', fontSize: 12, fontWeight: 'bold', marginTop: 4, textAlign: 'right' },
    aramaSatir: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    temizle: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#c9372c', justifyContent: 'center', alignItems: 'center' },
    temizleYazi: { color: 'white', fontSize: 24, fontWeight: 'bold' },
});
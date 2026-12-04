import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, FlatList } from 'react-native';

export default function GorevListesi() {
    // Adım 1 — State'ler ve görev ekleme
    const [gorevler, setGorevler] = useState([]);
    const [yeniGorev, setYeniGorev] = useState('');

    function ekle() {
        if (yeniGorev.trim() === '') {
            return;
        }
        // Kendin dene 2 — her göreve 10 XP
        const gorev = { id: String(Date.now()), metin: yeniGorev.trim(), tamam: false, xp: 10 };
        setGorevler([...gorevler, gorev]);
        setYeniGorev('');
    }

    // Adım 2 — Tamamlandı işaretleme
    function tamamla(id) {
        setGorevler(
            gorevler.map((g) => (g.id === id ? { ...g, tamam: !g.tamam } : g))
        );
    }

    // Adım 3 — Silme
    function sil(id) {
        setGorevler(gorevler.filter((g) => g.id !== id));
    }

    // Kendin dene 1 — Tamamlananları temizle (tamam olmayanları tut)
    function tamamlananlariTemizle() {
        setGorevler(gorevler.filter((g) => !g.tamam));
    }

    // Hesaplanan değerler (state değil, her çizimde listeden hesaplanır)
    const tamamlananlar = gorevler.filter((g) => g.tamam);
    // Kendin dene 2 — filter + reduce ile toplam XP
    const toplamXp = tamamlananlar.reduce((toplam, g) => toplam + g.xp, 0);

    // Adım 4 — Ekran
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}>Günlük Görevler</Text>
            <Text style={styles.xp}>⭐ Toplam XP: {toplamXp}</Text>
            <Text style={styles.sayac}>
                {tamamlananlar.length} / {gorevler.length} tamamlandı
            </Text>

            <View style={styles.ekleSatir}>
                <TextInput
                    value={yeniGorev}
                    onChangeText={setYeniGorev}
                    onSubmitEditing={ekle}
                    placeholder="Yeni görev..."
                    style={styles.kutu}
                />
                <Pressable onPress={ekle} style={styles.ekleButon}>
                    <Text style={styles.ekleYazi}>Ekle</Text>
                </Pressable>
            </View>

            {tamamlananlar.length > 0 && (
                <Pressable
                    onPress={tamamlananlariTemizle}
                    style={({ pressed }) => [styles.temizleButon, pressed && { opacity: 0.7 }]}
                >
                    <Text style={styles.temizleYazi}>Tamamlananları Temizle</Text>
                </Pressable>
            )}

            <FlatList
                data={gorevler}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.gorev}>
                        <Pressable style={{ flex: 1 }} onPress={() => tamamla(item.id)}>
                            <Text style={[styles.gorevYazi, item.tamam && styles.tamamYazi]}>
                                {item.tamam ? '✅ ' : '⬜ '}{item.metin}
                            </Text>
                        </Pressable>
                        <Text style={styles.gorevXp}>+{item.xp} XP</Text>
                        <Pressable onPress={() => sil(item.id)}>
                            <Text style={styles.sil}>Sil</Text>
                        </Pressable>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.bos}>Henüz görev yok. İlk görevini ekle!</Text>}
            />
        </View>
    );
}

// Adım 5 — Stiller
const styles = StyleSheet.create({
    ekran: { flex: 1, backgroundColor: '#f4f6fb', paddingTop: 60, paddingHorizontal: 16 },
    baslik: { fontSize: 26, fontWeight: 'bold' },
    sayac: { color: '#2f6fed', fontWeight: 'bold', marginTop: 4, marginBottom: 16 },
    ekleSatir: { flexDirection: 'row', gap: 8, marginBottom: 16 },
    kutu: { flex: 1, backgroundColor: 'white', borderWidth: 1, borderColor: '#ccd3e0', borderRadius: 10, padding: 12 },
    ekleButon: { backgroundColor: '#22a06b', borderRadius: 10, paddingHorizontal: 18, justifyContent: 'center' },
    ekleYazi: { color: 'white', fontWeight: 'bold' },
    gorev: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 14, borderRadius: 10, marginBottom: 8 },
    gorevYazi: { fontSize: 16 },
    tamamYazi: { textDecorationLine: 'line-through', color: 'gray' },
    sil: { color: '#c9372c', fontWeight: 'bold', paddingLeft: 12 },
    bos: { textAlign: 'center', color: 'gray', marginTop: 40 },
    // Kendin dene stilleri
    xp: { color: '#e2a400', fontSize: 16, fontWeight: 'bold', marginTop: 4 },
    gorevXp: { color: '#e2a400', fontWeight: 'bold', paddingLeft: 12 },
    temizleButon: { backgroundColor: '#c9372c', padding: 12, borderRadius: 10, marginBottom: 16 },
    temizleYazi: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
});
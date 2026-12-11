import { StyleSheet, View, Text, FlatList } from 'react-native';

// 7. haftadaki sıralama tablosu — Skorlar ekranına taşındı
const oyuncular = [
    { id: 1, isim: 'Kuzgun', puan: 1840 },
    { id: 2, isim: 'YıldızAvcısı', puan: 2510 },
    { id: 3, isim: 'DumanlıDağ', puan: 990 },
    { id: 4, isim: 'Pikselci', puan: 2230 },
    { id: 5, isim: 'Karaşimşek', puan: 1475 },
    { id: 6, isim: 'Bozkurt', puan: 2050 },
    { id: 7, isim: 'Ayışığı', puan: 1320 },
    { id: 8, isim: 'Ruzgar', puan: 760 },
];

// Kopyasını alıp büyükten küçüğe sırala (asıl dizi bozulmasın)
const siraliOyuncular = [...oyuncular].sort((a, b) => b.puan - a.puan);

const madalyalar = ['🥇', '🥈', '🥉'];

function SkorSatiri({ sira, isim, puan }) {
    const ilkUc = sira <= 3;
    return (
        <View style={[styles.satir, ilkUc && styles.ilkUcSatir]}>
            <Text style={styles.sira}>{ilkUc ? madalyalar[sira - 1] : sira}</Text>
            <Text style={styles.isim}>{isim}</Text>
            <Text style={[styles.puan, puan < 1000 && styles.dusukPuan]}>{puan}</Text>
        </View>
    );
}

export default function SiralamaTablosu() {
    return (
        <View style={styles.ekran}>
            <FlatList
                data={siraliOyuncular}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item, index }) => (
                    <SkorSatiri sira={index + 1} isim={item.isim} puan={item.puan} />
                )}
                ListHeaderComponent={
                    <View>
                        <Text style={styles.baslik}>Sezon Sıralaması</Text>
                        <FlatList
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            data={siraliOyuncular.slice(0, 3)}
                            keyExtractor={(item) => 'podyum' + item.id}
                            renderItem={({ item, index }) => (
                                <View style={styles.podyumKart}>
                                    <Text style={styles.podyumMadalya}>{madalyalar[index]}</Text>
                                    <Text style={styles.podyumIsim}>{item.isim}</Text>
                                    <Text style={styles.podyumPuan}>{item.puan}</Text>
                                </View>
                            )}
                            style={{ marginBottom: 16 }}
                        />
                    </View>
                }
                ItemSeparatorComponent={() => <View style={styles.ayirici} />}
                ListFooterComponent={
                    <Text style={styles.alt}>Toplam {siraliOyuncular.length} oyuncu</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    // Üstte artık başlık çubuğu var, paddingTop 60 yerine 16
    ekran: { flex: 1, backgroundColor: '#f4f6fb', paddingTop: 16, paddingHorizontal: 16 },
    baslik: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
    satir: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 14, borderRadius: 10 },
    ilkUcSatir: { backgroundColor: '#fff6d8' },
    sira: { width: 40, fontSize: 18, fontWeight: 'bold' },
    isim: { flex: 1, fontSize: 17 },
    puan: { fontSize: 17, fontWeight: 'bold', color: '#2f6fed' },
    ayirici: { height: 8 },
    alt: { textAlign: 'center', color: 'gray', marginVertical: 16 },
    dusukPuan: { color: '#c9372c' },
    podyumKart: { width: 140, backgroundColor: '#1c2b45', borderRadius: 14, padding: 16, marginRight: 10, alignItems: 'center' },
    podyumMadalya: { fontSize: 36 },
    podyumIsim: { color: 'white', fontSize: 16, fontWeight: 'bold', marginTop: 6 },
    podyumPuan: { color: '#ffd166', fontSize: 15, marginTop: 2 },
});
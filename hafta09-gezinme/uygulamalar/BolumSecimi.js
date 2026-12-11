import { StyleSheet, View, Text, Pressable, FlatList } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// Adım 1 — Veri
const bolumler = [
    { id: 1, ad: 'Sisli Orman', bolge: 'Kuzey', zorluk: 1, dusman: 8, kilitli: false,
        aciklama: 'Sisin içinde kaybolan köylüleri bul.' },
    { id: 2, ad: 'Terk Edilmiş Maden', bolge: 'Dağlar', zorluk: 2, dusman: 14, kilitli: false,
        aciklama: 'Madenin derinliklerindeki kızıl kristali çıkar.' },
    { id: 3, ad: 'Kum Fırtınası', bolge: 'Çöl', zorluk: 2, dusman: 18, kilitli: false,
        aciklama: 'Fırtına dinmeden kervanı vahaya ulaştır.' },
    { id: 4, ad: 'Buz Kalesi', bolge: 'Kuzey', zorluk: 3, dusman: 25, kilitli: true,
        aciklama: 'Kalenin buzdan muhafızlarını yen.' },
    { id: 5, ad: 'Ejderin İni', bolge: 'Volkan', zorluk: 3, dusman: 1, kilitli: true,
        aciklama: 'Son savaş: kadim ejderle yüzleş.' },
];

// Adım 2 — Bölüm listesi ekranı
function BolumListesiEkrani({ navigation }) {
    return (
        <FlatList
            style={styles.liste}
            data={bolumler}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <Pressable
                    disabled={item.kilitli}
                    onPress={() => navigation.navigate('BolumDetay', { id: item.id, ad: item.ad })}
                    style={[styles.kart, item.kilitli && styles.kilitliKart]}
                >
                    <Text style={styles.kartAd}>{item.kilitli ? '🔒 ' : ''}{item.ad}</Text>
                    <Text style={styles.kartAlt}>{item.bolge} · {'⭐'.repeat(item.zorluk)}</Text>
                </Pressable>
            )}
        />
    );
}


// Adım 3 — Bölüm detay ekranı
function BolumDetayEkrani({ route, navigation }) {
    const { id } = route.params;
    const bolum = bolumler.find((b) => b.id === id);

    // Kendin dene — bir sonraki bölüm (son bölümdeysek undefined olur)
    const sonraki = bolumler.find((b) => b.id === id + 1);
    const sonrakiGosterilsin = sonraki && !sonraki.kilitli;

    return (
        <View style={styles.detay}>
            <Text style={styles.detayAd}>{bolum.ad}</Text>
            <Text style={styles.detayBilgi}>Bölge: {bolum.bolge}</Text>
            <Text style={styles.detayBilgi}>Zorluk: {'⭐'.repeat(bolum.zorluk)}</Text>
            <Text style={styles.detayBilgi}>Düşman sayısı: {bolum.dusman}</Text>
            <Text style={styles.aciklama}>{bolum.aciklama}</Text>

            {/* push: aynı ekranın yeni bir kopyasını destenin üstüne koyar */}
            {sonrakiGosterilsin && (
                <Pressable
                    style={[styles.buton, { marginBottom: 10 }]}
                    onPress={() => navigation.push('BolumDetay', { id: sonraki.id, ad: sonraki.ad })}
                >
                    <Text style={styles.butonYazi}>Sonraki Bölüm: {sonraki.ad} →</Text>
                </Pressable>
            )}

            <Pressable style={styles.buton} onPress={() => navigation.goBack()}>
                <Text style={styles.butonYazi}>Bölümlere Dön</Text>
            </Pressable>
        </View>
    );
}
// Adım 4 — Stack
export default function BolumSecimi() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="BolumListesi" component={BolumListesiEkrani} options={{ title: 'Bölümler' }} />
                <Stack.Screen
                    name="BolumDetay"
                    component={BolumDetayEkrani}
                    options={({ route }) => ({ title: route.params.ad })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

// Adım 5 — Stiller
const styles = StyleSheet.create({
    liste: { backgroundColor: '#f4f6fb', padding: 12 },
    kart: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 10 },
    kilitliKart: { opacity: 0.4 },
    kartAd: { fontSize: 18, fontWeight: 'bold' },
    kartAlt: { color: 'gray', marginTop: 4 },
    detay: { flex: 1, backgroundColor: '#f4f6fb', padding: 24 },
    detayAd: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
    detayBilgi: { fontSize: 17, marginBottom: 6 },
    aciklama: { fontSize: 16, fontStyle: 'italic', color: '#4a5568', marginVertical: 16 },
    buton: { backgroundColor: '#2f6fed', padding: 14, borderRadius: 10 },
    butonYazi: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
});
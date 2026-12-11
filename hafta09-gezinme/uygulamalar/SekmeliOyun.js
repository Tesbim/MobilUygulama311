import { StyleSheet, View, Text, Pressable, FlatList } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Adım 1 — Importlar ve gezinme nesneleri
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Uygulama 2'den — veri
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

// Uygulama 2'den — bölüm listesi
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

// Uygulama 2'den — bölüm detayı (Sonraki Bölüm butonuyla)
function BolumDetayEkrani({ route, navigation }) {
    const { id } = route.params;
    const bolum = bolumler.find((b) => b.id === id);

    const sonraki = bolumler.find((b) => b.id === id + 1);
    const sonrakiGosterilsin = sonraki && !sonraki.kilitli;

    return (
        <View style={styles.detay}>
            <Text style={styles.detayAd}>{bolum.ad}</Text>
            <Text style={styles.detayBilgi}>Bölge: {bolum.bolge}</Text>
            <Text style={styles.detayBilgi}>Zorluk: {'⭐'.repeat(bolum.zorluk)}</Text>
            <Text style={styles.detayBilgi}>Düşman sayısı: {bolum.dusman}</Text>
            <Text style={styles.aciklama}>{bolum.aciklama}</Text>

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

// Adım 2 — Başarımlar ve Profil ekranları
const basarimlar = [
    { id: 1, ad: 'İlk Adım', aciklama: 'İlk bölümü bitir', kazanildi: true },
    { id: 2, ad: 'Madenci', aciklama: 'Terk Edilmiş Maden\'i bitir', kazanildi: true },
    { id: 3, ad: 'Buz Kıran', aciklama: 'Buz Kalesi\'ni bitir', kazanildi: false },
    { id: 4, ad: 'Ejder Avcısı', aciklama: 'Son savaşı kazan', kazanildi: false },
];
// Kendin dene 2 — kazanılmamış başarım sayısı (rozet için)
const kazanilmayanSayisi = basarimlar.filter((b) => !b.kazanildi).length;
function BasarimlarEkrani() {
    return (
        <FlatList
            style={styles.liste}
            data={basarimlar}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <View style={[styles.kart, !item.kazanildi && styles.kilitliKart]}>
                    <Text style={styles.kartAd}>{item.kazanildi ? '🏆 ' : '🔒 '}{item.ad}</Text>
                    <Text style={styles.kartAlt}>{item.aciklama}</Text>
                </View>
            )}
        />
    );
}

// Kendin dene 1 — navigation prop'unu alıyor ve başka sekmeye gidiyor
function ProfilEkrani({ navigation }) {
    const kazanilan = basarimlar.filter((b) => b.kazanildi).length;
    return (
        <View style={styles.detay}>
            <Text style={styles.detayAd}>Gölge Avcısı</Text>
            <Text style={styles.detayBilgi}>Seviye 7</Text>
            <Text style={styles.detayBilgi}>Başarımlar: {kazanilan} / {basarimlar.length}</Text>
            <Pressable
                style={[styles.buton, { marginTop: 16 }]}
                onPress={() => navigation.navigate('BolumlerSekmesi')}
            >
                <Text style={styles.butonYazi}>Bölümlere Git</Text>
            </Pressable>
        </View>
    );

}

// Adım 3 — Bölümler sekmesinin Stack'i
function BolumlerStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="BolumListesi" component={BolumListesiEkrani} options={{ title: 'Bölümler' }} />
            <Stack.Screen
                name="BolumDetay"
                component={BolumDetayEkrani}
                options={({ route }) => ({ title: route.params.ad })}
            />
        </Stack.Navigator>
    );
}

// Adım 4 — Yeni App: Tab Navigator
export default function SekmeliOyun() {
    return (
        <NavigationContainer>
            <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#2f6fed' }}>
                <Tab.Screen
                    name="BolumlerSekmesi"
                    component={BolumlerStack}
                    options={{
                        title: 'Bölümler',
                        headerShown: false,
                        tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color} />,
                    }}
                />
                <Tab.Screen
                    name="Basarimlar"
                    component={BasarimlarEkrani}
                    options={{
                        title: 'Başarımlar',
                        tabBarBadge: kazanilmayanSayisi,
                        tabBarIcon: ({ color, size }) => <Ionicons name="trophy" size={size} color={color} />,
                    }}
                />
                <Tab.Screen
                    name="Profil"
                    component={ProfilEkrani}
                    options={{
                        title: 'Profil',
                        tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}

// Uygulama 2'den — stiller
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
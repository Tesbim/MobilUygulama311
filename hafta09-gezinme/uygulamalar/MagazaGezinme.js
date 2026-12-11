import { StyleSheet, View, Text, Pressable, SectionList, FlatList } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 7. haftanın mağazası — kategorili ürünler (açıklama eklendi)
const magaza = [
    {
        title: '⚔️ Silahlar',
        data: [
            { id: 's1', ad: 'Ejder Kılıcı', fiyat: 250, aciklama: 'Ejder ateşinde dövülmüş efsanevi kılıç.' },
            { id: 's2', ad: 'Gölge Hançeri', fiyat: 120, aciklama: 'Sessiz ve hızlı; gölgelerden saldırır.' },
            { id: 's3', ad: 'Ateş Asası', fiyat: 300, aciklama: 'Ucundan alev topları fırlatır.' },
        ],
    },
    {
        title: '🛡️ Zırhlar',
        data: [
            { id: 'z1', ad: 'Demir Zırh', fiyat: 180, aciklama: 'Ağır ama sağlam bir koruma.' },
            { id: 'z2', ad: 'Elf Pelerini', fiyat: 140, aciklama: 'Giyeni ormanda görünmez kılar.' },
        ],
    },
    {
        title: '🧪 Şişeler',
        data: [
            { id: 'p1', ad: 'Can Şişesi', fiyat: 40, aciklama: '50 can puanı yeniler.' },
            { id: 'p2', ad: 'Mana Şişesi', fiyat: 50, aciklama: '30 mana puanı yeniler.' },
        ],
    },
];

// find tek düz dizide arar: kategorilerin data dizilerini tek diziye birleştiriyoruz
const tumUrunler = magaza.flatMap((kategori) => kategori.data);

// Çantam — bu hafta sabit liste (haftaya Context API ile mağazayla ortak olacak)
const sabitCanta = [
    { id: 'c1', ad: 'Can Şişesi' },
    { id: 'c2', ad: 'Gölge Hançeri' },
    { id: 'c3', ad: 'Elf Pelerini' },
];

// Ürün Listesi — dokununca detaya yalnızca id (ve başlık için ad) gönderilir
function UrunListesiEkrani({ navigation }) {
    return (
        <SectionList
            style={styles.liste}
            sections={magaza}
            keyExtractor={(item) => item.id}
            renderSectionHeader={({ section }) => (
                <Text style={styles.bolumBaslik}>{section.title}</Text>
            )}
            renderItem={({ item }) => (
                <Pressable
                    onPress={() => navigation.navigate('UrunDetay', { id: item.id, ad: item.ad })}
                    style={({ pressed }) => [styles.urun, pressed && { opacity: 0.7 }]}
                >
                    <Text style={styles.urunAd}>{item.ad}</Text>
                    <Text style={styles.urunFiyat}>🪙 {item.fiyat}</Text>
                </Pressable>
            )}
        />
    );
}

// Ürün Detay — ürünü id ile find kullanarak buluyor
function UrunDetayEkrani({ route, navigation }) {
    const { id } = route.params;
    const urun = tumUrunler.find((u) => u.id === id);

    return (
        <View style={styles.detay}>
            <Text style={styles.detayAd}>{urun.ad}</Text>
            <Text style={styles.detayFiyat}>🪙 {urun.fiyat} altın</Text>
            <Text style={styles.aciklama}>{urun.aciklama}</Text>
            <Pressable style={styles.buton} onPress={() => navigation.goBack()}>
                <Text style={styles.butonYazi}>Mağazaya Dön</Text>
            </Pressable>
        </View>
    );
}

function CantamEkrani() {
    return (
        <FlatList
            style={styles.liste}
            data={sabitCanta}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Text style={styles.cantaEsya}>• {item.ad}</Text>}
            ListHeaderComponent={<Text style={styles.cantaBaslik}>🎒 Çantam ({sabitCanta.length})</Text>}
        />
    );
}

// Mağaza sekmesinin içindeki Stack
function MagazaStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: '#14213d' },
                headerTintColor: '#ffd166',
            }}
        >
            <Stack.Screen name="UrunListesi" component={UrunListesiEkrani} options={{ title: 'Mağaza' }} />
            <Stack.Screen
                name="UrunDetay"
                component={UrunDetayEkrani}
                options={({ route }) => ({ title: route.params.ad })}
            />
        </Stack.Navigator>
    );
}

export default function MagazaGezinme() {
    return (
        <NavigationContainer>
            <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#e2a400' }}>
                <Tab.Screen
                    name="MagazaSekmesi"
                    component={MagazaStack}
                    options={{
                        title: 'Mağaza',
                        headerShown: false, // Stack'in başlığı kullanılsın
                        tabBarIcon: ({ color, size }) => <Ionicons name="cart" size={size} color={color} />,
                    }}
                />
                <Tab.Screen
                    name="Cantam"
                    component={CantamEkrani}
                    options={{
                        title: 'Çantam',
                        tabBarIcon: ({ color, size }) => <Ionicons name="bag" size={size} color={color} />,
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    liste: { flex: 1, backgroundColor: '#14213d', paddingHorizontal: 16 },
    bolumBaslik: { color: '#9fb6d4', fontSize: 18, fontWeight: 'bold', backgroundColor: '#14213d', paddingVertical: 8 },
    urun: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1c2b45', padding: 14, borderRadius: 10, marginBottom: 8 },
    urunAd: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    urunFiyat: { color: '#ffd166', fontSize: 16 },
    detay: { flex: 1, backgroundColor: '#14213d', padding: 24 },
    detayAd: { color: 'white', fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
    detayFiyat: { color: '#ffd166', fontSize: 20, marginBottom: 12 },
    aciklama: { color: '#9fb6d4', fontSize: 16, fontStyle: 'italic', marginBottom: 24 },
    buton: { backgroundColor: '#22a06b', padding: 14, borderRadius: 10 },
    butonYazi: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
    cantaBaslik: { color: 'white', fontSize: 20, fontWeight: 'bold', marginVertical: 12 },
    cantaEsya: { color: 'white', fontSize: 16, paddingVertical: 6 },
});
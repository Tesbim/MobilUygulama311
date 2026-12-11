import { StyleSheet, View, Text, Pressable } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SiralamaTablosu from '../bilesenler/SiralamaTablosu';

const Stack = createNativeStackNavigator();

// Adım 1 — Menü butonu bileşeni (6. haftadaki Pressable)
function MenuButonu({ baslik, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.buton, pressed && { opacity: 0.7 }]}
        >
            <Text style={styles.butonYazi}>{baslik}</Text>
        </Pressable>
    );
}

// Adım 2 — Ekranlar
function AnaMenuEkrani({ navigation }) {
    return (
        <View style={styles.anaMenu}>
            <Text style={styles.oyunAdi}>GÖLGE DİYARI</Text>
            <MenuButonu baslik="Oyna" onPress={() => navigation.navigate('Oyna')} />
            <MenuButonu baslik="Ayarlar" onPress={() => navigation.navigate('Ayarlar')} />
            <MenuButonu baslik="Skorlar" onPress={() => navigation.navigate('Skorlar')} />
            <MenuButonu baslik="Hakkında" onPress={() => navigation.navigate('Hakkinda')} />
        </View>
    );
}

function OynaEkrani({ navigation }) {
    return (
        <View style={styles.ekran}>
            <Text style={styles.yazi}>Oyun burada başlayacak...</Text>
            <MenuButonu baslik="Ayarlar" onPress={() => navigation.navigate('Ayarlar')} />
            {/* popToTop: aradaki tüm ekranları kaldırıp en alttaki Ana Menü'ye döner */}
            <MenuButonu baslik="Ana Menüye Dön" onPress={() => navigation.popToTop()} />
        </View>
    );
}

// navigation kullanmadıkları için almalarına gerek yok; geri dönüş başlıktaki okla
function AyarlarEkrani() {
    return (
        <View style={styles.ekran}>
            <Text style={styles.yazi}>Ses: Açık · Zorluk: Orta</Text>
        </View>
    );
}

function HakkindaEkrani() {
    return (
        <View style={styles.ekran}>
            <Text style={styles.yazi}>DOT311 dersi için geliştirilmiştir.</Text>
        </View>
    );
}

// Adım 3 — Stack ve ortak başlık stili
export default function OyunMenusu() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: '#14213d' },
                    headerTintColor: '#e2a400',
                }}
            >
                <Stack.Screen name="AnaMenu" component={AnaMenuEkrani} options={{ headerShown: false }} />
                {/* Kendin dene 2 — yalnızca bu ekranda başlık "Bölüm 1" ve kırmızı.
            Ekranın kendi options'ı, screenOptions'taki ortak stili sadece burada ezer. */}
                <Stack.Screen
                    name="Oyna"
                    component={OynaEkrani}
                    options={{ title: 'Bölüm 1', headerStyle: { backgroundColor: '#c9372c' } }}
                />
                <Stack.Screen name="Ayarlar" component={AyarlarEkrani} />
                {/* Kendin dene 1 — 7. haftanın sıralama tablosu ayrı ekran olarak */}
                <Stack.Screen name="Skorlar" component={SiralamaTablosu} />
                <Stack.Screen name="Hakkinda" component={HakkindaEkrani} options={{ title: 'Hakkında' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

// Adım 4 — Stiller
const styles = StyleSheet.create({
    anaMenu: { flex: 1, backgroundColor: '#14213d', justifyContent: 'center', padding: 32 },
    oyunAdi: { color: '#e2a400', fontSize: 36, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
    ekran: { flex: 1, backgroundColor: '#1c2b45', justifyContent: 'center', padding: 32 },
    yazi: { color: 'white', fontSize: 18, textAlign: 'center', marginBottom: 24 },
    buton: { backgroundColor: '#e2a400', padding: 16, borderRadius: 12, marginBottom: 12 },
    butonYazi: { color: '#14213d', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});
import { View, Text, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const bolumler = [
    { id: 1, ad: 'Orman Girişi', zorluk: 'Kolay' },
    { id: 2, ad: 'Karanlık Mağara', zorluk: 'Orta' },
    { id: 3, ad: 'Ejderha Kulesi', zorluk: 'Zor' },
];

// Gönderen ekran: navigate'in ikinci parametresi params
function BolumListesiEkrani({ navigation }) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
            {bolumler.map((b) => (
                <Button
                    key={b.id}
                    title={b.ad}
                    onPress={() => navigation.navigate('BolumDetay', { id: b.id, ad: b.ad })}
                />
            ))}
        </View>
    );
}

// Alan ekran: params route.params içinde gelir
function BolumDetayEkrani({ route }) {
    const { id } = route.params;
    // Sadece id geldi; veriyi asıl kaynaktan find ile buluyoruz
    const bolum = bolumler.find((b) => b.id === id);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginBottom: 8 }}>Seçilen bölüm: {id}</Text>
            <Text style={{ fontSize: 18 }}>{bolum.ad} · {bolum.zorluk}</Text>
        </View>
    );
}

export default function ParamsOrnegi() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="BolumListesi" component={BolumListesiEkrani} options={{ title: 'Bölümler' }} />
                {/* Başlığı params'a göre ayarlamak: options'a fonksiyon veriyoruz */}
                <Stack.Screen
                    name="BolumDetay"
                    component={BolumDetayEkrani}
                    options={({ route }) => ({ title: route.params.ad })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
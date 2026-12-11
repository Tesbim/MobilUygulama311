import { View, Text, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const bolumler = [
    { id: 1, ad: 'Orman Girişi' },
    { id: 2, ad: 'Karanlık Mağara' },
    { id: 3, ad: 'Ejderha Kulesi' },
];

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

function BolumDetayEkrani({ route }) {
    const bolum = bolumler.find((b) => b.id === route.params.id);
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 22 }}>{bolum.ad} detayı</Text>
            <Text style={{ color: 'gray', marginTop: 8 }}>Alttaki sekmeler hâlâ görünüyor 👇</Text>
        </View>
    );
}

function ProfilEkrani() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24 }}>👤 Profil</Text>
        </View>
    );
}

// Sekmenin içinde Stack: Stack'i ayrı bir bileşen yapıyoruz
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

export default function SekmeOrnegi() {
    return (
        // NavigationContainer yine tek ve en dışta
        <NavigationContainer>
            <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#e2a400' }}>
                <Tab.Screen
                    name="BolumlerSekmesi"
                    component={BolumlerStack}
                    options={{
                        title: 'Bölümler',
                        headerShown: false, // Tab'ın başlığını gizle, Stack'inki kullanılsın (geri oku orada)
                        tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color} />,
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
import { View, Text, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function AnaMenuEkrani({ navigation }) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginBottom: 16 }}>Ana Menü</Text>
            <Button title="Ayarlara Git" onPress={() => navigation.navigate('Ayarlar')} />
        </View>
    );
}

function AyarlarEkrani({ navigation }) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginBottom: 16 }}>Ayarlar</Text>
            <Button title="Geri Dön" onPress={() => navigation.goBack()} />
        </View>
    );
}

export default function IlkStack() {
    return (
        <NavigationContainer>
            {/* Başlığı stillendirmek — tüm ekranlara ortak stil */}
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: '#14213d' },
                    headerTintColor: 'white',
                }}
            >
                <Stack.Screen name="AnaMenu" component={AnaMenuEkrani} options={{ title: 'Ana Menü' }} />
                <Stack.Screen name="Ayarlar" component={AyarlarEkrani} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
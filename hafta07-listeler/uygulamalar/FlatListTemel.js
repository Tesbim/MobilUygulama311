import { FlatList, Text } from 'react-native';

// 1000 elemanlı deneme verisi
const oyuncular = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    isim: `Oyuncu ${i + 1}`,
}));

// renderItem'dan bileşene — satır kendi bileşeninde
function OyuncuSatiri({ isim, sira }) {
    return <Text style={{ padding: 16, fontSize: 18 }}>{sira}. {isim}</Text>;
}

export default function FlatListTemel() {
    return (
        <FlatList
            style={{ marginTop: 60, marginBottom: 60 }}
            data={oyuncular}
            keyExtractor={(item) => String(item.id)}
            // index: elemanın listedeki sırası (0'dan başlar)
            renderItem={({ item, index }) => <OyuncuSatiri isim={item.isim} sira={index + 1} />}
        />
    );
}

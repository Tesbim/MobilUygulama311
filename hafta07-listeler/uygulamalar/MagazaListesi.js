import { SectionList, Text } from 'react-native';

// Her bölümün bir başlığı (title) ve kendi elemanları (data) var
const magaza = [
    { title: 'Silahlar', data: ['Ejder Kılıcı', 'Gölge Hançeri', 'Ateş Asası'] },
    { title: 'Zırhlar', data: ['Demir Zırh', 'Elf Pelerini'] },
    { title: 'Şişeler', data: ['Can Şişesi', 'Mana Şişesi'] },
    { title: 'Yüzükler', data: ['Güç Yüzüğü', 'Görünmezlik Yüzüğü', 'Hız Yüzüğü'] },
];

export default function MagazaListesi() {
    return (
        <SectionList
            style={{ marginTop: 60 }}
            sections={magaza}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => <Text style={{ padding: 12, fontSize: 16 }}>{item}</Text>}
            renderSectionHeader={({ section }) => (
                <Text style={{ padding: 12, fontSize: 20, fontWeight: 'bold', backgroundColor: '#eef3ff' }}>
                    {section.title}
                </Text>
            )}
        />
    );
}
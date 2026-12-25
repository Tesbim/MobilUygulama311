import { createContext, useContext, useState } from 'react';
import { View, Text, Switch } from 'react-native';

// 1) Paylaşım kanalı; Provider'ın dışında okunursa varsayılan değer true
const SoundContext = createContext(true);

// 3) İki bileşen de props almadan değeri context'ten okuyor
function SoundIcon() {
  const soundOn = useContext(SoundContext);
  return <Text style={{ fontSize: 22 }}>{soundOn ? 'Ses: Açık' : 'Ses: Kapalı'}</Text>;
}

function Footer() {
  const soundOn = useContext(SoundContext);
  return <Text style={{ color: 'gray' }}>{soundOn ? 'Müzik çalıyor' : 'Sessiz mod'}</Text>;
}

export default function Settings() {
  const [soundOn, setSoundOn] = useState(true);

  return (
    // 2) Provider: içindeki tüm bileşenler bu değeri görür
    <SoundContext value={soundOn}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }}>
        <SoundIcon />
        <Switch value={soundOn} onValueChange={setSoundOn} />
        <Footer />
      </View>
    </SoundContext>
  );
}

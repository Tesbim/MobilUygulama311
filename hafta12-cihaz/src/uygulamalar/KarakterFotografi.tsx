import { useEffect, useRef, useState } from 'react';
import { Alert, View, Text, TextInput, Image, Pressable, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { Colors } from '@/constants/Colors';

// Karakter sınıfları ve fotoğraf çerçevesinin rengi
const CLASSES = [
  { name: 'Savaşçı', color: Colors.danger },
  { name: 'Büyücü', color: Colors.blue },
  { name: 'Okçu', color: Colors.success },
];

export default function CharacterPhoto() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('front');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [heroClass, setHeroClass] = useState(CLASSES[0]);
  // null: sayım yok; 3, 2, 1: fotoğrafa kalan saniye
  const [countdown, setCountdown] = useState<number | null>(null);
  // Ekrandaki kamera bileşenine erişmek için
  const cameraRef = useRef<CameraView>(null);

  // Her saniye bir azalt, 1'den sonra fotoğrafı çek
  useEffect(() => {
    if (countdown === null) return;

    const id = setTimeout(async () => {
      if (countdown > 1) {
        setCountdown(countdown - 1);
        return;
      }
      try {
        const photo = await cameraRef.current?.takePictureAsync({ quality: 0.5 });
        if (photo) setPhotoUri(photo.uri);
      } catch {
        Alert.alert('Fotoğraf çekilemedi', 'Tekrar dene.');
      } finally {
        setCountdown(null);
      }
    }, 1000);

    return () => clearTimeout(id);
  }, [countdown]);

  // Telefon izin durumunu henüz bildirmedi
  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.text}>Karakter fotoğrafı için kamera iznine ihtiyacımız var.</Text>
        {!permission.canAskAgain && (
          <Text style={styles.text}>İzin penceresi açılmıyorsa telefonun Ayarlar menüsünden izin ver.</Text>
        )}
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>İzin Ver</Text>
        </Pressable>
      </View>
    );
  }

  const flipCamera = () => {
    setFacing(facing === 'front' ? 'back' : 'front');
  };

  if (photoUri) {
    return (
      <View style={[styles.container, styles.center]}>
        <View style={styles.card}>
          <Image source={{ uri: photoUri }} style={[styles.avatar, { borderColor: heroClass.color }]} />
          <TextInput
            style={styles.input}
            placeholder="Karakterinin adı"
            placeholderTextColor={Colors.muted}
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.cardTitle}>{name || 'İsimsiz Kahraman'}</Text>
          <Text style={[styles.className, { color: heroClass.color }]}>{heroClass.name}</Text>

          <View style={styles.classes}>
            {CLASSES.map((c) => (
              <Pressable
                key={c.name}
                style={[styles.classButton, c.name === heroClass.name && { backgroundColor: c.color }]}
                onPress={() => setHeroClass(c)}
              >
                <Text style={styles.classText}>{c.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Pressable style={styles.button} onPress={() => setPhotoUri(null)}>
          <Text style={styles.buttonText}>Yeniden Çek</Text>
        </Pressable>
      </View>
    );
  }

  const counting = countdown !== null;

  return (
    <View style={styles.container}>
      <View style={styles.camera}>
        <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
        {counting && (
          <View style={styles.countdown}>
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
        )}
      </View>
      <View style={styles.controls}>
        <Pressable
          style={[styles.button, styles.secondary, counting && styles.disabled]}
          onPress={flipCamera}
          disabled={counting}
        >
          <Text style={styles.buttonText}>Çevir</Text>
        </Pressable>
        <Pressable
          style={[styles.button, counting && styles.disabled]}
          onPress={() => setCountdown(3)}
          disabled={counting}
        >
          <Text style={styles.buttonText}>Fotoğraf Çek</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy },
  center: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  text: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 16 },
  camera: { flex: 1 },
  // Kamera görüntüsünün üzerini kaplar, sayıyı ortalar
  countdown: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdownText: { color: Colors.white, fontSize: 140, fontWeight: 'bold' },
  // Alttaki boşluk, butonlar telefonun gezinme çubuğunun altında kalmasın diye
  controls: { flexDirection: 'row', justifyContent: 'space-evenly', padding: 24, paddingBottom: 56 },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 12,
  },
  disabled: { opacity: 0.4 },
  secondary: { backgroundColor: Colors.navyLight },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  card: {
    backgroundColor: Colors.navyLight,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  avatar: { width: 160, height: 160, borderRadius: 80, borderWidth: 6 },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    width: '100%',
    marginTop: 16,
  },
  cardTitle: { color: Colors.gold, fontSize: 24, fontWeight: 'bold', marginTop: 12 },
  className: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  classes: { flexDirection: 'row', gap: 8, marginTop: 16 },
  classButton: { flex: 1, backgroundColor: Colors.mutedDark, paddingVertical: 12, borderRadius: 10 },
  classText: { color: Colors.white, textAlign: 'center', fontWeight: 'bold' },
});

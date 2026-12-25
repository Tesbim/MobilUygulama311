import { useRef, useState } from 'react';
import { View, Text, TextInput, Image, Pressable, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { Colors } from '@/constants/Colors';

export default function CharacterPhoto() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('front');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [name, setName] = useState('');
  // Ekrandaki kamera bileşenine erişmek için
  const cameraRef = useRef<CameraView>(null);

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

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.5 });
    if (photo) setPhotoUri(photo.uri);
  };

  const flipCamera = () => {
    setFacing(facing === 'front' ? 'back' : 'front');
  };

  if (photoUri) {
    return (
      <View style={[styles.container, styles.center]}>
        <View style={styles.card}>
          <Image source={{ uri: photoUri }} style={styles.avatar} />
          <TextInput
            style={styles.input}
            placeholder="Karakterinin adı"
            placeholderTextColor={Colors.muted}
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.cardTitle}>{name || 'İsimsiz Kahraman'}</Text>
        </View>
        <Pressable style={styles.button} onPress={() => setPhotoUri(null)}>
          <Text style={styles.buttonText}>Yeniden Çek</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
      <View style={styles.controls}>
        <Pressable style={[styles.button, styles.secondary]} onPress={flipCamera}>
          <Text style={styles.buttonText}>Çevir</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={takePhoto}>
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
  // Alttaki boşluk, butonlar telefonun gezinme çubuğunun altında kalmasın diye
  controls: { flexDirection: 'row', justifyContent: 'space-evenly', padding: 24, paddingBottom: 56 },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 12,
  },
  secondary: { backgroundColor: Colors.navyLight },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  card: {
    backgroundColor: Colors.navyLight,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  avatar: { width: 160, height: 160, borderRadius: 80, borderWidth: 4, borderColor: Colors.gold },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    width: '100%',
    marginTop: 16,
  },
  cardTitle: { color: Colors.gold, fontSize: 24, fontWeight: 'bold', marginTop: 12 },
});

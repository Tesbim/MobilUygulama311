import { Redirect, type Href } from 'expo-router';

// Açılacak uygulama: '/oyun' (alıştırma) ya da '/dukkan' (Uygulama 3).
// Önceki uygulamalar için bu dosyanın tamamını şununla değiştir:
// export { default } from '@/uygulamalar/TurSayaci';
export default function Index() {
  // "as Href": Expo, Windows'ta klasörlerin adresini tür listesine yanlış yazıyor
  return <Redirect href={'/oyun' as Href} />;
}

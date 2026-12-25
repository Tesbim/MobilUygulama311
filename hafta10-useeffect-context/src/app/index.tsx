import { Redirect, type Href } from 'expo-router';

// Uygulama 3 birden fazla ekrandan oluşuyor; src/app/dukkan klasörüne yönlendir.
// Önceki uygulamalar için bu dosyanın tamamını şununla değiştir:
// export { default } from '@/uygulamalar/TurSayaci';
export default function Index() {
  // "as Href": Expo, Windows'ta klasörlerin adresini tür listesine yanlış yazıyor
  return <Redirect href={'/dukkan' as Href} />;
}

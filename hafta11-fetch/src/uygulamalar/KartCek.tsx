import { useEffect, useState } from 'react';
import { View, Text, Image, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const API = 'https://deckofcardsapi.com/api/deck';

type Card = {
  code: string;
  image: string;
  value: string;
  suit: string;
};

type DeckResponse = {
  success: boolean;
  deck_id: string;
  remaining: number;
};

type DrawResponse = {
  success: boolean;
  cards: Card[];
  remaining: number;
};

// API'nin İngilizce değerleri için çeviri tabloları
const suitNames: Record<string, string> = {
  HEARTS: 'Kupa',
  DIAMONDS: 'Karo',
  CLUBS: 'Sinek',
  SPADES: 'Maça',
};

const valueNames: Record<string, string> = {
  ACE: 'As',
  KING: 'Papaz',
  QUEEN: 'Kız',
  JACK: 'Vale',
};

// 21 oyunu: As = 1, Vale/Kız/Papaz = 10, diğerleri sayı değeri
function cardPoints(card: Card) {
  if (card.value === 'ACE') return 1;
  if (['KING', 'QUEEN', 'JACK'].includes(card.value)) return 10;
  return Number(card.value);
}

export default function DrawCard() {
  const [deckId, setDeckId] = useState<string | null>(null);
  const [hand, setHand] = useState<Card[]>([]);
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Puan ayrı bir state değil, eldeki kartlardan hesaplanıyor
  const total = hand.reduce((sum, c) => sum + cardPoints(c), 0);
  const lost = total > 21;
  const drawDisabled = loading || !deckId || remaining === 0 || lost;

  // Ekran açılınca: karıştırılmış yeni bir deste oluştur
  useEffect(() => {
    let ignore = false;

    async function createDeck() {
      try {
        const response = await fetch(`${API}/new/shuffle/?deck_count=1`);
        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
        const data: DeckResponse = await response.json();
        if (!ignore) {
          setDeckId(data.deck_id);
          setRemaining(data.remaining);
        }
      } catch {
        if (!ignore) setError('Deste oluşturulamadı. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    createDeck();
    return () => {
      ignore = true;
    };
  }, []);

  // Butona basılınca: kullanıcının eylemi olduğu için useEffect'e değil buraya yazılır
  const drawCard = async () => {
    if (!deckId) return;
    // Oyun iki kartla başlar, sonra birer birer çekilir
    const count = hand.length === 0 ? 2 : 1;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API}/${deckId}/draw/?count=${count}`);
      if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
      const data: DrawResponse = await response.json();
      setHand((h) => [...h, ...data.cards]);
      setRemaining(data.remaining);
    } catch {
      setError('Kart çekilemedi. Tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const shuffleDeck = async () => {
    if (!deckId) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API}/${deckId}/shuffle/`);
      if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
      const data: DeckResponse = await response.json();
      setHand([]);
      setRemaining(data.remaining);
    } catch {
      setError('Deste karıştırılamadı. Tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const lastCard = hand[hand.length - 1];
  const cardName = lastCard
    ? `Son kart: ${suitNames[lastCard.suit]} ${valueNames[lastCard.value] ?? lastCard.value}`
    : 'Henüz kart çekmedin';

  return (
    <View style={styles.container}>
      <Text style={styles.remaining}>Destede kalan: {remaining}</Text>

      <View style={styles.table}>
        <View style={styles.hand}>
          {hand.length > 0 ? (
            hand.map((c) => <Image key={c.code} source={{ uri: c.image }} style={styles.cardImage} />)
          ) : (
            <View style={styles.cardBack} />
          )}
        </View>
        <Text style={styles.cardName}>{cardName}</Text>
        <Text style={styles.total}>Toplam: {total}</Text>
        {lost && <Text style={styles.lost}>Kaybettin!</Text>}
      </View>

      {loading && <ActivityIndicator color={Colors.gold} />}
      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable
        style={[styles.button, drawDisabled && styles.disabled]}
        onPress={drawCard}
        disabled={drawDisabled}
      >
        <Text style={styles.buttonText}>{remaining === 0 && deckId ? 'Deste bitti' : 'Kart Çek'}</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.secondary, (loading || !deckId) && styles.disabled]}
        onPress={shuffleDeck}
        disabled={loading || !deckId}
      >
        <Text style={styles.buttonText}>Desteyi Karıştır (Yeni Oyun)</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  remaining: { color: Colors.white, fontSize: 18, textAlign: 'center' },
  table: { alignItems: 'center', marginVertical: 24 },
  hand: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  cardImage: { width: 90, height: 125 },
  cardBack: {
    width: 90,
    height: 125,
    borderRadius: 10,
    backgroundColor: Colors.navyLight,
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  cardName: { color: Colors.gold, fontSize: 22, fontWeight: 'bold', marginTop: 12 },
  total: { color: Colors.white, fontSize: 20, marginTop: 8 },
  lost: { color: Colors.danger, fontSize: 28, fontWeight: 'bold', marginTop: 8 },
  error: { color: Colors.danger, textAlign: 'center', marginVertical: 8 },
  button: { backgroundColor: Colors.gold, padding: 16, borderRadius: 12, marginTop: 12 },
  secondary: { backgroundColor: Colors.navyLight },
  disabled: { opacity: 0.4 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

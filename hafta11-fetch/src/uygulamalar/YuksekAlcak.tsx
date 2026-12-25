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

type Guess = 'high' | 'low';

const specialValues: Record<string, number> = { ACE: 1, JACK: 11, QUEEN: 12, KING: 13 };

// As = 1, Vale = 11, Kız = 12, Papaz = 13, diğerleri sayı değeri
function cardValue(card: Card) {
  return specialValues[card.value] ?? Number(card.value);
}

// İki yerde kullanılıyor: ekran açılınca ve tahmin yapınca
async function drawOne(deckId: string): Promise<DrawResponse> {
  const response = await fetch(`${API}/${deckId}/draw/?count=1`);
  if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
  return response.json();
}

export default function HighLow() {
  const [deckId, setDeckId] = useState<string | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState('Sıradaki kart yüksek mi, alçak mı?');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [round, setRound] = useState(0);

  // Ekran açılınca ve her yeni oyunda: deste oluştur, ilk kartı çek
  useEffect(() => {
    let ignore = false;

    async function startGame() {
      try {
        const response = await fetch(`${API}/new/shuffle/?deck_count=1`);
        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
        const deck: DeckResponse = await response.json();
        // İkinci istek ilkinin cevabındaki deck_id'yi kullanıyor
        const first = await drawOne(deck.deck_id);
        if (!ignore) {
          setDeckId(deck.deck_id);
          setCard(first.cards[0]);
          setRemaining(first.remaining);
        }
      } catch {
        if (!ignore) setError('Oyun başlatılamadı. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    startGame();
    return () => {
      ignore = true;
    };
  }, [round]);

  const guess = async (choice: Guess) => {
    if (!deckId || !card) return;
    setLoading(true);
    setError(null);
    try {
      const data = await drawOne(deckId);
      const nextCard = data.cards[0];
      const difference = cardValue(nextCard) - cardValue(card);

      if (difference === 0) {
        setMessage('Eşit çıktı, seri aynen devam.');
      } else if (difference > 0 === (choice === 'high')) {
        setStreak(streak + 1);
        setMessage('Doğru! Devam et.');
      } else {
        setGameOver(true);
      }
      setCard(nextCard);
      setRemaining(data.remaining);
    } catch {
      setError('Kart çekilemedi. Tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const newGame = () => {
    setDeckId(null);
    setCard(null);
    setStreak(0);
    setGameOver(false);
    setMessage('Sıradaki kart yüksek mi, alçak mı?');
    setError(null);
    setLoading(true);
    setRound((r) => r + 1);
  };

  const deckFinished = card !== null && remaining === 0;
  const canGuess = card !== null && !gameOver && !deckFinished;

  return (
    <View style={styles.container}>
      <Text style={styles.streak}>Seri: {streak}</Text>

      <View style={styles.table}>
        {card ? (
          <Image source={{ uri: card.image }} style={styles.cardImage} />
        ) : (
          <View style={styles.cardBack} />
        )}
      </View>

      {gameOver ? (
        <Text style={styles.gameOver}>Oyun bitti! Serin: {streak}</Text>
      ) : (
        <Text style={styles.message}>{deckFinished ? 'Deste bitti, tebrikler!' : message}</Text>
      )}

      <View style={styles.status}>
        {loading && <ActivityIndicator color={Colors.gold} />}
        {error && <Text style={styles.error}>{error}</Text>}
      </View>

      {canGuess ? (
        <View style={styles.buttons}>
          <Pressable
            style={[styles.button, styles.high, loading && styles.disabled]}
            onPress={() => guess('high')}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Yüksek</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.low, loading && styles.disabled]}
            onPress={() => guess('low')}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Alçak</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.buttons}>
          <Pressable
            style={[styles.button, loading && styles.disabled]}
            onPress={newGame}
            disabled={loading}
          >
            <Text style={styles.buttonText}>{error ? 'Tekrar Dene' : 'Yeni Oyun'}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  streak: { color: Colors.gold, fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  table: { alignItems: 'center', marginVertical: 24 },
  cardImage: { width: 160, height: 222 },
  cardBack: {
    width: 160,
    height: 222,
    borderRadius: 10,
    backgroundColor: Colors.navyLight,
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  message: { color: Colors.white, fontSize: 18, textAlign: 'center' },
  gameOver: { color: Colors.danger, fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  status: { minHeight: 48, justifyContent: 'center' },
  error: { color: Colors.danger, textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 12 },
  button: { flex: 1, backgroundColor: Colors.gold, padding: 16, borderRadius: 12 },
  high: { backgroundColor: Colors.success },
  low: { backgroundColor: Colors.blue },
  disabled: { opacity: 0.4 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ShopItem } from '@/data/shopItems';

// Context'ten okunabilecek her şey
type PlayerContextValue = {
  gold: number;
  inventory: ShopItem[];
  level: number;
  buyItem: (item: ShopItem) => boolean;
  sellItem: (index: number) => void;
  sellAll: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

// Eşyalar yarı fiyatına satılır
const sellPrice = (item: ShopItem) => Math.floor(item.price / 2);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [gold, setGold] = useState(200);
  const [inventory, setInventory] = useState<ShopItem[]>([]);
  const [purchases, setPurchases] = useState(0);

  // Kendin dene 1: her 3 alımda seviye 1 artar (alım sayısından hesaplanır, ayrı state değil)
  const level = 1 + Math.floor(purchases / 3);

  // Satın alma başarılıysa true, altın yetmezse false döner
  const buyItem = (item: ShopItem) => {
    if (gold < item.price) return false;
    setGold(gold - item.price);
    setInventory([...inventory, item]);
    setPurchases(purchases + 1);
    return true;
  };

  // Çantada aynı eşyadan birden fazla olabilir; bu yüzden id değil sıra (index)
  const sellItem = (index: number) => {
    const item = inventory[index];
    setGold(gold + sellPrice(item));
    setInventory(inventory.filter((_, i) => i !== index));
  };

  // Kendin dene 2: çantadaki her şeyi yarı fiyatına sat
  const sellAll = () => {
    const total = inventory.reduce((sum, item) => sum + sellPrice(item), 0);
    setGold(gold + total);
    setInventory([]);
  };

  return (
    <PlayerContext value={{ gold, inventory, level, buyItem, sellItem, sellAll }}>
      {children}
    </PlayerContext>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer, PlayerProvider içinde kullanılmalı.');
  }
  return context;
}

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ShopItem } from '@/data/shopItems';

// Context'ten okunabilecek her şey: iki değer, iki fonksiyon
type PlayerContextValue = {
  gold: number;
  inventory: ShopItem[];
  buyItem: (item: ShopItem) => boolean;
  sellItem: (index: number) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [gold, setGold] = useState(200);
  const [inventory, setInventory] = useState<ShopItem[]>([]);

  // Satın alma başarılıysa true, altın yetmezse false döner
  const buyItem = (item: ShopItem) => {
    if (gold < item.price) return false;
    setGold(gold - item.price);
    setInventory([...inventory, item]);
    return true;
  };

  // Çantada aynı eşyadan birden fazla olabilir; bu yüzden id değil sıra (index)
  const sellItem = (index: number) => {
    const item = inventory[index];
    setGold(gold + Math.floor(item.price / 2));
    setInventory(inventory.filter((_, i) => i !== index));
  };

  return (
    <PlayerContext value={{ gold, inventory, buyItem, sellItem }}>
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

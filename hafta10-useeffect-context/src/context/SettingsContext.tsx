import { createContext, useContext, useState, type ReactNode } from 'react';

export type Difficulty = 'Kolay' | 'Orta' | 'Zor';

type SettingsContextValue = {
  soundOn: boolean;
  difficulty: Difficulty;
  setSoundOn: (value: boolean) => void;
  setDifficulty: (value: Difficulty) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [soundOn, setSoundOn] = useState(true);
  const [difficulty, setDifficulty] = useState<Difficulty>('Kolay');

  return (
    <SettingsContext value={{ soundOn, difficulty, setSoundOn, setDifficulty }}>
      {children}
    </SettingsContext>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings, SettingsProvider içinde kullanılmalı.');
  }
  return context;
}

'use client'
import { createContext, useContext, useState } from 'react';

// Liste centralisée des thèmes disponibles - MAJ ici pour de nouveaux themes
const AVAILABLE_THEMES = ['themes', 'themes_2', 'themes_3'] as const;
type ThemeType = typeof AVAILABLE_THEMES[number];

type ThemeContextType = {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>('themes');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

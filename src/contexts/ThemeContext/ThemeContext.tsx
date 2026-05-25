// src/contexts/ThemeContext/ThemeContext.tsx
import { createContext } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
}

// Valor padrão do contexto, usado se um componente tentar consumir
// o contexto fora de um Provider.
const defaultContextValue: ThemeContextType = {
  theme: 'light',
  toggleTheme: () => console.warn('ThemeProvider não encontrado'),
};

export const ThemeContext = createContext<ThemeContextType>(defaultContextValue);
// src/contexts/ThemeContext/useTheme.tsx
import { useContext } from 'react';
import {ThemeContext, type ThemeContextType } from './ThemeContext';

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    // Isso pode acontecer se o defaultContextValue for undefined e não houver Provider
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
};
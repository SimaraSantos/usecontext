import { useTheme } from '../contexts/ThemeContext/useTheme';

export default function BotaoTema() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button type="button" onClick={toggleTheme}>
      Alternar para {theme === 'light' ? 'dark' : 'light'}
    </button>
  );
}

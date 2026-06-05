import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true);
  const [mapPreferences, setMapPreferences] = useState({
    defaultLayer: 'satellite',
    showBoundaries: true,
    showLabels: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem('geonexus-theme');
    if (saved) {
      const parsed = JSON.parse(saved);
      setDarkMode(parsed.darkMode ?? true);
      if (parsed.mapPreferences) setMapPreferences(parsed.mapPreferences);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'geonexus-theme',
      JSON.stringify({ darkMode, mapPreferences })
    );
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode, mapPreferences]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const updateMapPreferences = (prefs) =>
    setMapPreferences((prev) => ({ ...prev, ...prefs }));

  return (
    <ThemeContext.Provider
      value={{ darkMode, toggleDarkMode, mapPreferences, updateMapPreferences }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

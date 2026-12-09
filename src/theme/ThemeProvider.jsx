import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import {
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  clearStoredTheme,
  getStoredTheme,
  getSystemTheme,
  isValidTheme,
  resolveInitialTheme,
  setStoredTheme,
} from './themeStorage';

export function ThemeProvider({ children }) {
  const [initial] = useState(() => resolveInitialTheme());
  const [theme, setThemeState] = useState(initial.theme);
  const [hasExplicitPreference, setHasExplicitPreference] = useState(
    initial.hasExplicitPreference
  );

  // Synchronize root DOM attribute/class/colorScheme before paint
  useLayoutEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Explicit user selection: persist and lock against OS auto-override
  const setTheme = useCallback((nextTheme) => {
    if (!isValidTheme(nextTheme)) return;
    setStoredTheme(nextTheme);
    setHasExplicitPreference(true);
    setThemeState((prev) => (prev === nextTheme ? prev : nextTheme));
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      setStoredTheme(next);
      return next;
    });
    setHasExplicitPreference(true);
  }, []);

  const resetToSystemTheme = useCallback(() => {
    clearStoredTheme();
    setHasExplicitPreference(false);
    setThemeState(getSystemTheme());
  }, []);

  // Follow OS color-scheme changes only when user has no explicit saved preference
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (event) => {
      if (hasExplicitPreference || getStoredTheme() !== null) return;
      const systemNext = event.matches ? 'dark' : 'light';
      setThemeState((prev) => (prev === systemNext ? prev : systemNext));
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
      return () => mediaQuery.removeEventListener('change', handleSystemChange);
    }

    mediaQuery.addListener(handleSystemChange);
    return () => mediaQuery.removeListener(handleSystemChange);
  }, [hasExplicitPreference]);

  // Cross-tab synchronization via window storage event (fires only in other tabs)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleStorage = (event) => {
      if (event.key !== null && event.key !== THEME_STORAGE_KEY) return;

      if (isValidTheme(event.newValue)) {
        setHasExplicitPreference(true);
        setThemeState((prev) => (prev === event.newValue ? prev : event.newValue));
        return;
      }

      // Key cleared, removed, or overwritten with invalid value -> fall back safely
      const validStored = getStoredTheme();
      if (validStored) {
        setHasExplicitPreference(true);
        setThemeState((prev) => (prev === validStored ? prev : validStored));
      } else {
        setHasExplicitPreference(false);
        const sys = getSystemTheme();
        setThemeState((prev) => (prev === sys ? prev : sys));
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme: theme,
      isDark: theme === 'dark',
      hasExplicitPreference,
      setTheme,
      toggleTheme,
      resetToSystemTheme,
    }),
    [theme, hasExplicitPreference, setTheme, toggleTheme, resetToSystemTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

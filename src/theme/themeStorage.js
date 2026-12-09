export const THEME_STORAGE_KEY = 'sangillence-theme';
export const VALID_THEMES = ['light', 'dark'];

export function isValidTheme(value) {
  return value === 'light' || value === 'dark';
}

export function getStoredTheme() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function setStoredTheme(theme) {
  if (typeof window === 'undefined' || !isValidTheme(theme)) return false;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function clearStoredTheme() {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function resolveInitialTheme() {
  const stored = getStoredTheme();
  if (stored) {
    return { theme: stored, hasExplicitPreference: true };
  }
  return { theme: getSystemTheme(), hasExplicitPreference: false };
}

export function applyThemeToDocument(theme) {
  if (typeof document === 'undefined' || !isValidTheme(theme)) return;
  const root = document.documentElement;
  if (root.getAttribute('data-theme') !== theme) {
    root.setAttribute('data-theme', theme);
  }
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
}

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Platform, useColorScheme } from 'react-native';

// ─── Palettes ──────────────────────────────────────────────────────────────
export const gradient = ['#C6F432', '#B4E21F', '#8FBF0F'] as const;

export type Theme = {
  bg: string;
  card: string;
  cardAlt: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  accent2: string;
  accent3: string;
  chip: string;
  chipText: string;
  glow: string;
  glow2: string;
  sidebar: string;
  sidebarBorder: string;
  iconBg: string;
  iconBorder: string;
  iconText: string;
  navActive: string;
  navActiveText: string;
  navText: string;
  inputBg: string;
  inputBorder: string;
  tabContentBg: string;
  avatarBg: string;
  avatarBorder: string;
  primaryBtnBg: readonly [string, string];
  primaryBtnText: string;
  primaryBtnBorder: string;
};

const LIME = '#C6F432';

const darkPalette: Theme = {
  bg: '#0A0A0A',
  card: '#111111',
  cardAlt: '#151515',
  text: '#F4F4F0',
  muted: '#9A9A94',
  border: '#232323',
  accent: LIME,
  accent2: '#D7FA6A',
  accent3: '#EBFFA8',
  chip: '#161616',
  chipText: '#E6E6E0',
  glow: 'rgba(198, 244, 50, 0.10)',
  glow2: 'rgba(198, 244, 50, 0.05)',
  sidebar: '#0A0A0A',
  sidebarBorder: 'rgba(255,255,255,0.08)',
  iconBg: 'rgba(255,255,255,0.04)',
  iconBorder: 'rgba(255,255,255,0.12)',
  iconText: '#F4F4F0',
  navActive: 'rgba(198,244,50,0.10)',
  navActiveText: LIME,
  navText: '#D8D8D2',
  inputBg: '#0F0F0F',
  inputBorder: 'rgba(255, 255, 255, 0.14)',
  tabContentBg: '#0A0A0A',
  avatarBg: '#161616',
  avatarBorder: 'rgba(255, 255, 255, 0.16)',
  primaryBtnBg: [LIME, '#B4E21F'],
  primaryBtnText: '#0A0A0A',
  primaryBtnBorder: LIME,
};

const lightPalette: Theme = {
  bg: '#F6F6F1',
  card: '#FFFFFF',
  cardAlt: '#F1F1EA',
  text: '#0A0A0A',
  muted: '#5E5E58',
  border: '#DDDDD3',
  accent: '#4D7C0F',
  accent2: '#65A30D',
  accent3: '#365314',
  chip: '#ECEFE2',
  chipText: '#2F4A0A',
  glow: 'rgba(132, 204, 22, 0.14)',
  glow2: 'rgba(132, 204, 22, 0.07)',
  sidebar: '#FFFFFF',
  sidebarBorder: 'rgba(0, 0, 0, 0.08)',
  iconBg: 'rgba(0, 0, 0, 0.04)',
  iconBorder: 'rgba(0, 0, 0, 0.12)',
  iconText: '#1A1A1A',
  navActive: 'rgba(77, 124, 15, 0.12)',
  navActiveText: '#4D7C0F',
  navText: '#333330',
  inputBg: '#FAFAF5',
  inputBorder: '#CFCFC4',
  tabContentBg: '#F6F6F1',
  avatarBg: '#E5E5DC',
  avatarBorder: 'rgba(0, 0, 0, 0.12)',
  primaryBtnBg: [LIME, '#B4E21F'],
  primaryBtnText: '#0A0A0A',
  primaryBtnBorder: '#9BC91A',
};

/** Display / body / mono font stacks (Google Fonts are loaded in app/+html.tsx on web). */
export const fonts = {
  display: Platform.OS === 'web' ? "'Unbounded', 'Arial Black', sans-serif" : undefined,
  body: Platform.OS === 'web' ? "'Inter', system-ui, sans-serif" : undefined,
  mono: Platform.OS === 'web' ? "'JetBrains Mono', 'Space Mono', monospace" : 'SpaceMono',
};

export type ThemeMode = 'dark' | 'light' | 'system';

// ─── Context ───────────────────────────────────────────────────────────────
type ThemeContextValue = {
  theme: Theme;
  mode: ThemeMode;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: darkPalette,
  mode: 'dark',
  isDark: true,
  setMode: () => {},
  toggleMode: () => {},
});

// ─── Provider ──────────────────────────────────────────────────────────────
const STORAGE_KEY = 'portfolio_theme_mode';

function readStoredMode(): ThemeMode {
  try {
    if (typeof localStorage !== 'undefined') {
      const val = localStorage.getItem(STORAGE_KEY);
      if (val === 'light' || val === 'dark' || val === 'system') return val;
    }
  } catch {}
  return 'dark';
}

function writeStoredMode(mode: ThemeMode) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, mode);
    }
  } catch {}
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  // Default to dark on initial render to match static pre-rendered HTML
  const [mode, setModeState] = useState<ThemeMode>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = readStoredMode();
    if (stored && stored !== 'dark') {
      setModeState(stored);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      writeStoredMode(mode);
    }
  }, [mode, mounted]);

  const effectiveDark =
    mode === 'dark' || (mode === 'system' && systemScheme === 'dark');

  const theme = effectiveDark ? darkPalette : lightPalette;

  const setMode = (m: ThemeMode) => setModeState(m);

  const toggleMode = () => {
    setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider
      value={{ theme, mode, isDark: effectiveDark, setMode, toggleMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hooks ─────────────────────────────────────────────────────────────────
export function useThemeContext() {
  return useContext(ThemeContext);
}

/** Drop-in replacement for the old useTheme() — returns just the palette */
export function useTheme(): Theme {
  return useContext(ThemeContext).theme;
}

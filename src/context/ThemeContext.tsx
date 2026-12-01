import React, { createContext, useContext, useState, useEffect } from 'react';
import { ColorTheme, COLOR_THEMES, ThemeColorId, AppThemeSettings } from '../types/theme';

interface ThemeContextType {
  currentTheme: ColorTheme;
  themeId: ThemeColorId;
  setThemeId: (id: ThemeColorId) => void;
  paperAccentStyle: 'classic' | 'accent-border' | 'tinted-header';
  setPaperAccentStyle: (style: 'classic' | 'accent-border' | 'tinted-header') => void;
  customHex: string;
  setCustomHex: (hex: string) => void;
  applyCustomColor: (hex: string) => void;
  resetTheme: () => void;
}

const STORAGE_KEY = 'exam_crafter_theme_settings';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeColorId>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (COLOR_THEMES.some((t) => t.id === parsed.themeId)) {
            return parsed.themeId;
          }
        }
      } catch (e) {
        // fallback
      }
    }
    return 'indigo';
  });

  const [paperAccentStyle, setPaperAccentStyleState] = useState<'classic' | 'accent-border' | 'tinted-header'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.paperAccentStyle) return parsed.paperAccentStyle;
        }
      } catch (e) {
        // fallback
      }
    }
    return 'classic';
  });

  const [customHex, setCustomHexState] = useState<string>('#4f46e5');
  const [activeCustomTheme, setActiveCustomTheme] = useState<ColorTheme | null>(null);

  const baseTheme = COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];
  const currentTheme = activeCustomTheme || baseTheme;

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          themeId,
          paperAccentStyle,
          customHex,
        })
      );
    } catch (e) {
      // ignore
    }
  }, [themeId, paperAccentStyle, customHex]);

  // Apply CSS Variables to root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', currentTheme.primary);
    root.style.setProperty('--theme-hover', currentTheme.primaryHover);
    root.style.setProperty('--theme-light', currentTheme.primaryLight);
    root.style.setProperty('--theme-text', currentTheme.primaryText);
    root.style.setProperty('--theme-border', currentTheme.primaryBorder);
    root.style.setProperty('--theme-ring', currentTheme.ring);
  }, [currentTheme]);

  const setThemeId = (id: ThemeColorId) => {
    setActiveCustomTheme(null);
    setThemeIdState(id);
  };

  const setPaperAccentStyle = (style: 'classic' | 'accent-border' | 'tinted-header') => {
    setPaperAccentStyleState(style);
  };

  const applyCustomColor = (hex: string) => {
    setCustomHexState(hex);
    // Simple light background generation
    setActiveCustomTheme({
      id: 'indigo', // dummy
      name: 'Custom School Color',
      tag: 'Custom Brand',
      primary: hex,
      primaryHover: hex,
      primaryLight: '#f8fafc',
      primaryText: hex,
      primaryBorder: hex + '40',
      ring: hex + '40',
      swatch: '',
    });
  };

  const resetTheme = () => {
    setActiveCustomTheme(null);
    setThemeIdState('indigo');
    setPaperAccentStyleState('classic');
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        themeId,
        setThemeId,
        paperAccentStyle,
        setPaperAccentStyle,
        customHex,
        setCustomHex: setCustomHexState,
        applyCustomColor,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

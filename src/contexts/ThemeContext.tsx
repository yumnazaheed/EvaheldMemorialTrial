import React, { createContext, useContext, useMemo } from "react";
import {
  type MemorialTheme,
  getThemeById,
  getDefaultTheme,
  generateThemeCSS,
} from "../lib/themes";

interface ThemeContextType {
  theme: MemorialTheme;
  themeCSS: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  themeId?: string;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  themeId,
  children,
}) => {
  const theme = useMemo(() => {
    const baseTheme = themeId ? getThemeById(themeId) || getDefaultTheme() : getDefaultTheme();

    // Balanced color palette with blue accent
    return {
      ...baseTheme,
      colors: {
        background: "#ffffff",
        text: "#333333",
        primary: "#1e90ff",
        secondary: "#f5f5f5",
        highlight: "#ffb74d",
        border: "#e0e0e0",
        hover: "#d6e6ff",
        accent: "#ff4081",           // example pink accent
        muted: "#888888",            // muted text
        cardBackground: "#f9f9f9",   // card backgrounds
      },

      typography: {
        ...baseTheme.typography,
        headingFont: "Arial, sans-serif",
        bodyFont: "Helvetica, sans-serif",
      },
    };
  }, [themeId]);

  const themeCSS = useMemo(() => generateThemeCSS(theme), [theme]);

  const value = useMemo(() => ({ theme, themeCSS }), [theme, themeCSS]);

  return (
    <ThemeContext.Provider value={value}>
      <div
        className={`theme-${theme.id} theme-category-${theme.category}`}
        style={{
          background: theme.colors.background,
          color: theme.colors.text,
          fontFamily: theme.typography.bodyFont,
          fontWeight: theme.typography.bodyWeight,
        }}
        data-theme={theme.id}
      >
        <style>{`
          .theme-${theme.id} {
            ${themeCSS}
          }
        `}</style>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};

export default ThemeProvider;

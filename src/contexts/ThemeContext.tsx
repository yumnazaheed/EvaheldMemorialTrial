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
    return themeId
      ? getThemeById(themeId) || getDefaultTheme()
      : getDefaultTheme();
  }, [themeId]);

  const themeCSS = useMemo(() => {
    return generateThemeCSS(theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      themeCSS,
    }),
    [theme, themeCSS]
  );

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
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export default ThemeProvider;

import React from "react";
import {
  getAllThemes,
  getThemesByCategory,
  type MemorialTheme,
} from "../lib/themes";

interface ThemeSelectorProps {
  currentThemeId?: string;
  onThemeChange: (themeId: string) => void;
  className?: string;
}

interface ThemePreviewCardProps {
  theme: MemorialTheme;
  isSelected: boolean;
  onClick: () => void;
}

const ThemePreviewCard: React.FC<ThemePreviewCardProps> = ({
  theme,
  isSelected,
  onClick,
}) => {
  return (
    <div
      className={`theme-preview cursor-pointer border-2 rounded-lg p-4 transition-all duration-300 hover:scale-105 ${
        isSelected
          ? "border-blue-500 ring-2 ring-blue-200"
          : "border-gray-200 hover:border-gray-300"
      }`}
      onClick={onClick}
    >
      <div
        className="preview-container rounded-lg p-4 mb-2"
        style={{
          background: theme.colors.background,
          color: theme.colors.text,
          fontFamily: theme.typography.headingFont,
        }}
      >
        <div
          className="preview-header text-lg font-semibold mb-2"
          style={{
            color: theme.colors.primary,
            fontWeight: theme.typography.headingWeight,
          }}
        >
          John Doe
        </div>
        <div
          className="preview-dates text-sm mb-3"
          style={{ color: theme.colors.muted }}
        >
          1950 - 2023
        </div>
        <div
          className={`preview-card p-3 text-sm ${
            theme.layout.borderRadius === "none"
              ? "rounded-none"
              : theme.layout.borderRadius === "small"
              ? "rounded"
              : theme.layout.borderRadius === "medium"
              ? "rounded-lg"
              : "rounded-xl"
          }`}
          style={{
            backgroundColor: theme.colors.cardBackground,
            color: theme.colors.text,
            fontFamily: theme.typography.bodyFont,
            border:
              theme.visual.cardStyle === "bordered"
                ? `1px solid ${theme.colors.accent}`
                : "none",
            boxShadow:
              theme.visual.shadowStyle === "none"
                ? "none"
                : theme.visual.shadowStyle === "soft"
                ? "0 2px 8px rgba(0,0,0,0.1)"
                : "0 8px 25px rgba(0,0,0,0.2)",
          }}
        >
          "A life well lived leaves a legacy of love."
        </div>
      </div>
      <div className="theme-info">
        <div className="theme-name font-medium text-gray-900">{theme.name}</div>
        <div className="theme-category text-xs text-gray-500 capitalize">
          {theme.category}
        </div>
      </div>
    </div>
  );
};

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentThemeId,
  onThemeChange,
  className = "",
}) => {
  const themes = getAllThemes();
  const categories = ["classic", "modern", "nature", "artistic"] as const;

  return (
    <div className={`theme-selector ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Choose a Memorial Theme
        </h2>
        <p className="text-gray-600">
          Select from {themes.length} beautifully crafted themes to honor your
          loved one's memory.
        </p>
      </div>

      {categories.map((category) => {
        const categoryThemes = getThemesByCategory(category);
        return (
          <div key={category} className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 capitalize">
              {category} Themes ({categoryThemes.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {categoryThemes.map((theme) => (
                <ThemePreviewCard
                  key={theme.id}
                  theme={theme}
                  isSelected={currentThemeId === theme.id}
                  onClick={() => onThemeChange(theme.id)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ThemeSelector;

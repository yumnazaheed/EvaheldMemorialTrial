import React from "react";
import { useTheme } from "../../../contexts/ThemeContext";

interface ThemeSectionProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  hasBackground?: boolean;
  spacing?: "compact" | "normal" | "spacious";
}

export const ThemeSection: React.FC<ThemeSectionProps> = ({
  children,
  className = "",
  style = {},
  hasBackground = false,
  spacing,
}) => {
  const { theme } = useTheme();

  const getSectionStyles = () => {
    const baseStyles: React.CSSProperties = {
      color: theme.colors.text,
      fontFamily: theme.typography.bodyFont,
      fontWeight: theme.typography.bodyWeight,
    };

    // Use custom spacing or theme default
    const sectionSpacing = spacing || theme.layout.sectionSpacing;

    if (sectionSpacing === "compact") {
      baseStyles.padding = "2rem 1rem";
    } else if (sectionSpacing === "spacious") {
      baseStyles.padding = "4rem 1rem";
    } else {
      baseStyles.padding = "3rem 1rem";
    }

    // Background handling
    if (hasBackground) {
      baseStyles.backgroundColor =
        theme.sections?.alternatingBackground ||
        `color-mix(in srgb, ${theme.colors.primary} 8%, transparent)`;
    }

    return { ...baseStyles, ...style };
  };

  return (
    <section
      className={`relative ${className}`.trim()}
      style={getSectionStyles()}
    >
      {children}
    </section>
  );
};

export default ThemeSection;

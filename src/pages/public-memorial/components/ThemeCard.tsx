import React from "react";
import { useTheme } from "../../../contexts/ThemeContext";

interface ThemeCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  variant?: "default" | "compact" | "full";
}

export const ThemeCard: React.FC<ThemeCardProps> = ({
  children,
  className = "",
  style = {},
  variant = "default",
}) => {
  const { theme } = useTheme();

  const getCardStyles = () => {
    const baseStyles: React.CSSProperties = {
      backgroundColor: theme.colors.cardBackground,
      color: theme.colors.text,
      fontFamily: theme.typography.bodyFont,
      fontWeight: theme.typography.bodyWeight,
    };

    // Border radius
    if (theme.layout.borderRadius === "none") {
      baseStyles.borderRadius = "0";
    } else if (theme.layout.borderRadius === "small") {
      baseStyles.borderRadius = "0.5rem";
    } else if (theme.layout.borderRadius === "medium") {
      baseStyles.borderRadius = "1rem";
    } else {
      baseStyles.borderRadius = "1.5rem";
    }

    // Card style specific properties
    if (theme.visual.cardStyle === "elevated") {
      baseStyles.boxShadow =
        theme.visual.shadowStyle === "dramatic"
          ? "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          : theme.visual.shadowStyle === "soft"
          ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
          : "none";
    } else if (theme.visual.cardStyle === "bordered") {
      baseStyles.border = `${
        theme.visual.borderWidth === "thick"
          ? "3px"
          : theme.visual.borderWidth === "medium"
          ? "2px"
          : "1px"
      } solid ${theme.colors.accent}`;
      baseStyles.boxShadow =
        theme.visual.shadowStyle === "soft"
          ? "0 1px 3px rgba(0, 0, 0, 0.1)"
          : "none";
    } else if (theme.visual.cardStyle === "glass") {
      baseStyles.backgroundColor = theme.colors.cardBackground.includes("rgba")
        ? theme.colors.cardBackground
        : `${theme.colors.cardBackground}CC`;
      baseStyles.backdropFilter = "blur(10px)";
      baseStyles.border = "1px solid rgba(255, 255, 255, 0.2)";
      if (theme.visual.glowEffect) {
        baseStyles.boxShadow = `0 0 20px ${theme.colors.primary}40`;
      }
    } else {
      // flat
      baseStyles.boxShadow = "none";
    }

    // Variant-specific padding
    if (variant === "compact") {
      baseStyles.padding = "1rem";
    } else if (variant === "full") {
      baseStyles.padding = "2rem";
    } else {
      baseStyles.padding = "1.5rem";
    }

    return { ...baseStyles, ...style };
  };

  const cardClasses = `
    transition-all duration-300 ease-in-out
    ${theme.visual.cardStyle === "elevated" ? "hover:shadow-lg" : ""}
    ${className}
  `.trim();

  return (
    <div className={cardClasses} style={getCardStyles()}>
      {children}
    </div>
  );
};

export default ThemeCard;

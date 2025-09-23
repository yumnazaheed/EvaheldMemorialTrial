import React from "react";
import { useTheme } from "../../../contexts/ThemeContext";

interface ThemeHeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  style?: React.CSSProperties;
  variant?: "primary" | "secondary" | "muted";
}

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export const ThemeHeading: React.FC<ThemeHeadingProps> = ({
  children,
  level = 2,
  className = "",
  style = {},
  variant = "primary",
}) => {
  const { theme } = useTheme();

  const getHeadingStyles = () => {
    const baseStyles: React.CSSProperties = {
      fontFamily: theme.typography.headingFont,
      fontWeight: theme.typography.headingWeight,
      margin: 0,
    };

    // Color based on variant
    if (variant === "primary") {
      baseStyles.color = theme.colors.primary;
    } else if (variant === "secondary") {
      baseStyles.color = theme.colors.secondary;
    } else {
      baseStyles.color = theme.colors.muted;
    }

    // Size based on level
    if (level === 1) {
      baseStyles.fontSize = "clamp(2.5rem, 5vw, 4rem)";
      baseStyles.lineHeight = "1.1";
    } else if (level === 2) {
      baseStyles.fontSize = "clamp(1.5rem, 3vw, 2rem)";
      baseStyles.lineHeight = "1.2";
    } else if (level === 3) {
      baseStyles.fontSize = "clamp(1.25rem, 2.5vw, 1.5rem)";
      baseStyles.lineHeight = "1.3";
    } else {
      baseStyles.fontSize = "1rem";
      baseStyles.lineHeight = "1.4";
    }

    return { ...baseStyles, ...style };
  };

  const HeadingTag = `h${level}` as HeadingLevel;

  return React.createElement(
    HeadingTag,
    {
      className,
      style: getHeadingStyles(),
    },
    children
  );
};

export default ThemeHeading;

import type { ReactNode } from "react";
import { useTheme } from "../../../contexts/ThemeContext";

interface AlternatingSectionProps {
  children: ReactNode;
  hasBackground?: boolean;
  previousSectionBackground?: string;
  nextSectionBackground?: string;
}

export const AlternatingSection = ({
  children,
  hasBackground = true,
  previousSectionBackground,
  nextSectionBackground,
}: AlternatingSectionProps) => {
  const { theme } = useTheme();

  const alternatingBg =
    theme.sections?.alternatingBackground ||
    `color-mix(in srgb, ${theme.colors.primary} 8%, transparent)`;

  // Check if theme uses gradient background
  const hasGradientBackground =
    theme.colors.background.startsWith("linear-gradient");

  // For gradient themes, we'll use a different approach
  const getTransitionColors = () => {
    if (!hasGradientBackground) {
      // Non-gradient themes use the original logic
      const topBg =
        previousSectionBackground ||
        (hasBackground ? theme.colors.background : alternatingBg);
      const bottomBg =
        nextSectionBackground ||
        (hasBackground ? theme.colors.background : alternatingBg);
      return { topBg, bottomBg, useGradientTransition: false };
    }

    // For gradient themes, create smooth transitions
    const adjacentBg = hasBackground ? "transparent" : alternatingBg;

    return {
      topBg: adjacentBg,
      bottomBg: adjacentBg,
      useGradientTransition: true,
    };
  };

  const { topBg, bottomBg, useGradientTransition } = getTransitionColors();

  if (useGradientTransition) {
    // For gradient themes, remove alternating sections completely - just render content
    return <div className="relative">{children}</div>;
  }

  // Original SVG transitions for non-gradient themes
  return (
    <div
      className="relative"
      style={{
        backgroundColor: hasBackground ? alternatingBg : "transparent",
      }}
    >
      {hasBackground && (
        <>
          {/* Top transition from previous section */}
          <div
            className="absolute -top-[1px] left-0 w-full overflow-hidden leading-[0]"
            style={{ backgroundColor: topBg }}
          >
            <svg
              className="relative block w-full h-[30px]"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              viewBox="0 0 1200 30"
            >
              <path
                d="M0,0 C300,30 900,30 1200,0 L1200,30 L0,30 Z"
                fill={alternatingBg}
              />
            </svg>
          </div>
          {/* Bottom transition to next section */}
          <div
            className="absolute -bottom-[1px] left-0 w-full overflow-hidden leading-[0]"
            style={{ backgroundColor: bottomBg }}
          >
            <svg
              className="relative block w-full h-[30px]"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              viewBox="0 0 1200 30"
            >
              <path
                d="M0,30 C300,0 900,0 1200,30 L1200,0 L0,0 Z"
                fill={alternatingBg}
              />
            </svg>
          </div>
        </>
      )}
      {children}
    </div>
  );
};

import { useEffect, useState, useRef } from "react";
import { useTheme } from "../../../contexts/ThemeContext";

interface SeeMoreButtonProps {
  text?: string;
  expanded?: boolean;
  onToggle?: () => void;
}

export const SeeMoreButton = ({
  text,
  expanded,
  onToggle,
}: SeeMoreButtonProps) => {
  const { theme } = useTheme();
  const [savedScrollY, setSavedScrollY] = useState<number | null>(null);
  const [shouldScrollToButton, setShouldScrollToButton] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    const isExpanding = !expanded; // If currently not expanded, clicking will expand

    if (isExpanding) {
      // When expanding ("see more"), preserve current scroll position
      setSavedScrollY(window.scrollY);
      setShouldScrollToButton(false);
    } else {
      // When collapsing ("see less"), scroll to button position
      setShouldScrollToButton(true);
      setSavedScrollY(null);
    }

    // Call the parent's toggle function
    onToggle?.();
  };

  // Handle scrolling after DOM updates
  useEffect(() => {
    if (savedScrollY !== null) {
      // Restore scroll position for expansion
      requestAnimationFrame(() => {
        window.scrollTo(0, savedScrollY);
        setSavedScrollY(null);
      });
    } else if (shouldScrollToButton && buttonRef.current) {
      // Scroll to button position for collapse
      requestAnimationFrame(() => {
        const buttonRect = buttonRef.current!.getBoundingClientRect();
        const scrollY =
          window.scrollY + buttonRect.top - window.innerHeight / 2;
        window.scrollTo({ top: scrollY, behavior: "smooth" });
        setShouldScrollToButton(false);
      });
    }
  }, [savedScrollY, shouldScrollToButton]);

  return (
    <div ref={buttonRef} className="mt-5 flex justify-center">
      <button
        className={`inline-flex items-center gap-1 cursor-pointer px-4 py-2 text-xs md:text-sm font-semibold transition-colors border ${
          theme.components.buttonStyle === "pill"
            ? "rounded-full"
            : theme.components.buttonStyle === "rounded"
            ? "rounded-lg"
            : "rounded-none"
        }`}
        style={{
          color: theme.colors.primary,
          backgroundColor: `${theme.colors.primary}20`,
          borderColor: `${theme.colors.primary}40`,
          fontFamily: theme.typography.bodyFont,
        }}
        onClick={handleClick}
        type="button"
      >
        {text || (expanded ? "See less" : "See more")}{" "}
        {!text && (expanded ? "▴" : "▾")}
      </button>
    </div>
  );
};

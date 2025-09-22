import { useEffect, useState, useRef } from "react";

interface SeeMoreButtonProps {
  text?: string;
  expanded?: boolean;
  onToggle?: () => void;
  colorTheme: string;
}

export const SeeMoreButton = ({
  text,
  expanded,
  onToggle,
  colorTheme,
}: SeeMoreButtonProps) => {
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
        className="inline-flex items-center gap-1 cursor-pointer rounded-full px-4 py-2 text-xs md:text-sm font-semibold transition-colors"
        style={{
          color: colorTheme,
          backgroundColor: `${colorTheme}20`,
          borderColor: `${colorTheme}40`,
          borderWidth: 1,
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

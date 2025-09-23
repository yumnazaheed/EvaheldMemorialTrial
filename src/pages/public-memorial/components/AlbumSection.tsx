import { useState, useRef, useEffect } from "react";
import type { AlbumPhoto } from "../../../lib/types";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";
import { ThemeSection } from "../../../components/shared/ThemeSection";
import { ThemeCard } from "../../../components/shared/ThemeCard";
import { ThemeHeading } from "../../../components/shared/ThemeHeading";

interface AlbumSectionProps {
  title?: string;
  subheading?: string;
  photos?: AlbumPhoto[];
}

export const AlbumSection = ({
  title,
  subheading,
  photos,
}: AlbumSectionProps) => {
  const { theme } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [needsExpansion, setNeedsExpansion] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  if (!title && !subheading && !photos) return null;

  useEffect(() => {
    if (contentRef.current) {
      const contentHeight = contentRef.current.scrollHeight;
      setNeedsExpansion(contentHeight > 400);
    }
  }, [photos]);

  return (
    <ThemeSection>
      <div className="text-center">
        {title && (
          <ThemeHeading level={2} className="mb-2">
            {title}
          </ThemeHeading>
        )}
        {subheading && (
          <p
            className="text-xs md:text-sm mb-2"
            style={{ color: theme.colors.muted }}
          >
            {subheading}
          </p>
        )}
      </div>
      {photos && photos.length > 0 && (
        <div className="mt-4 mb-2 mx-auto max-w-2xl">
          <ThemeCard variant="full">
            <div
              ref={contentRef}
              style={
                !expanded && needsExpansion
                  ? {
                      maxHeight: "400px",
                      overflow: "hidden",
                      transition: "max-height 0.3s",
                    }
                  : { transition: "max-height 0.3s" }
              }
            >
              <div className="columns-2 md:columns-3 gap-6 space-y-6">
                {photos.map((photo, idx) => (
                  <ThemeCard
                    key={idx}
                    className="mb-6 break-inside-avoid overflow-hidden"
                    variant="compact"
                  >
                    <img
                      src={photo.photo}
                      alt={photo.caption}
                      className="w-full h-auto object-cover -m-4 mb-2"
                      style={{ display: "block", width: "calc(100% + 2rem)" }}
                    />
                    <p className="text-xs" style={{ color: theme.colors.text }}>
                      {photo.caption}
                    </p>
                  </ThemeCard>
                ))}
              </div>
            </div>
            {needsExpansion && (
              <SeeMoreButton
                expanded={expanded}
                onToggle={() => setExpanded((v) => !v)}
              />
            )}
          </ThemeCard>
        </div>
      )}
    </ThemeSection>
  );
};

import { useState, useRef, useEffect } from "react";
import type { AlbumPhoto } from "../../../lib/types";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";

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
    <section className="relative">
      <div className="px-4 py-14">
        <div className="text-center ">
          {title && (
            <h2
              className="text-2xl md:text-3xl mb-2"
              style={{
                color: theme.colors.primary,
                fontFamily: theme.typography.headingFont,
                fontWeight: theme.typography.headingWeight,
              }}
            >
              {title}
            </h2>
          )}
          {subheading && (
            <p className="text-xs md:text-sm text-gray-600 mb-2">
              {subheading}
            </p>
          )}
        </div>
        {photos && photos.length > 0 && (
          <div className="bg-white mt-4 mb-2 shadow-sm rounded-2xl p-5 md:p-8 mx-auto max-w-2xl border border-gray-100">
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
                  <div
                    key={idx}
                    className="flex flex-col bg-white rounded-xl shadow border border-gray-100 overflow-hidden mb-6 break-inside-avoid"
                  >
                    <img
                      src={photo.photo}
                      alt={photo.caption}
                      className="w-full h-auto object-cover"
                      style={{ display: "block", width: "100%" }}
                    />
                    <div className="p-4">
                      <p className="text-xs text-gray-700">{photo.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {needsExpansion && (
              <SeeMoreButton
                expanded={expanded}
                onToggle={() => setExpanded((v) => !v)}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

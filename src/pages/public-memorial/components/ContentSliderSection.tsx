import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { useTheme } from "../../../contexts/ThemeContext";
import { ThemeSection } from "../../../components/shared/ThemeSection";
import { ThemeCard } from "../../../components/shared/ThemeCard";
import { ThemeHeading } from "../../../components/shared/ThemeHeading";

interface ContentSliderSectionProps {
  title?: string;
  subheading?: string;
  content?: ContentItem[];
}

export const ContentSliderSection = ({
  title,
  subheading,
  content,
}: ContentSliderSectionProps) => {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!title && !subheading && !content) return null;
  if (!content || content.length === 0) return null;

  const hasMultipleItems = content.length > 1;

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % content.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + content.length) % content.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const renderMediaItem = (item: ContentItem) => {
    if (item.type === "video") {
      return (
        <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden">
          <video
            src={item.url}
            className="w-full h-full object-cover"
            controls
          />
        </div>
      );
    }

    return (
      <div className="relative w-full aspect-video bg-gray-100 rounded-xl overflow-hidden">
        <img
          src={item.url}
          alt={item.caption || "Content image"}
          className="w-full h-full object-cover"
        />
      </div>
    );
  };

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

      <div className="mt-4 mb-2 mx-auto max-w-2xl">
        <ThemeCard variant="full">
          <div className="relative">
            {/* Main content area */}
            <div className="relative overflow-hidden rounded-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: hasMultipleItems ? 100 : 0 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: hasMultipleItems ? -100 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full"
                >
                  {renderMediaItem(content[currentIndex])}
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows - only show if multiple items */}
              {hasMultipleItems && (
                <>
                  <button
                    onClick={goToPrevious}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200 z-10"
                    style={{ color: theme.colors.primary }}
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200 z-10"
                    style={{ color: theme.colors.primary }}
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            {content[currentIndex].caption && (
              <div className="mt-4">
                <p
                  className="text-sm md:text-base text-center leading-6"
                  style={{ color: theme.colors.text }}
                >
                  {content[currentIndex].caption}
                </p>
              </div>
            )}

            {/* Dots indicator - only show if multiple items */}
            {hasMultipleItems && (
              <div className="flex justify-center mt-6 space-x-2">
                {content.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentIndex
                        ? "w-6"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    style={{
                      backgroundColor:
                        index === currentIndex
                          ? theme.colors.primary
                          : undefined,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Counter - only show if multiple items */}
            {hasMultipleItems && (
              <div className="text-center mt-2">
                <span className="text-xs" style={{ color: theme.colors.muted }}>
                  {currentIndex + 1} of {content.length}
                </span>
              </div>
            )}
          </div>
        </ThemeCard>
      </div>
    </ThemeSection>
  );
};

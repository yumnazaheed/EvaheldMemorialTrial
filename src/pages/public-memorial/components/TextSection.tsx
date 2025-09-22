import Markdown from "react-markdown";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";

interface TextSectionProps {
  title?: string;
  subheading?: string;
  bodyText?: string;
}

export const TextSection = ({
  title,
  subheading,
  bodyText,
}: TextSectionProps) => {
  const { theme } = useTheme();
  const [expanded, setExpanded] = useState(false);

  if (!title && !subheading && !bodyText) return null;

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
        {bodyText && bodyText.length > 0 && (
          <div
            className={`mt-4 mb-2 p-5 md:p-8 mx-auto max-w-xl md:max-w-2xl border ${
              theme.visual.cardStyle === "flat"
                ? "shadow-none"
                : theme.visual.cardStyle === "elevated"
                ? "shadow-lg"
                : theme.visual.cardStyle === "bordered"
                ? "shadow-sm border-2"
                : "shadow-sm backdrop-blur-sm"
            } ${
              theme.layout.borderRadius === "none"
                ? "rounded-none"
                : theme.layout.borderRadius === "small"
                ? "rounded-lg"
                : theme.layout.borderRadius === "medium"
                ? "rounded-xl"
                : "rounded-2xl"
            }`}
            style={{
              backgroundColor: theme.colors.cardBackground,
              borderColor:
                theme.visual.cardStyle === "bordered"
                  ? theme.colors.accent
                  : "transparent",
            }}
          >
            <div
              className={`text-sm md:text-base leading-6 md:leading-7 whitespace-pre-wrap ${
                expanded ? "line-clamp-none" : "line-clamp-8"
              }`}
              style={{
                color: theme.colors.text,
                fontFamily: theme.typography.bodyFont,
                fontWeight: theme.typography.bodyWeight,
              }}
            >
              <Markdown>{bodyText}</Markdown>
            </div>

            {bodyText && bodyText.length > 220 && (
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

// React import for useState without importing React in jsx runtime projects
import { useState } from "react";

export default TextSection;

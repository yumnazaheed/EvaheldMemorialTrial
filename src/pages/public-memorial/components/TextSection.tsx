import { useState } from "react";
import Markdown from "react-markdown";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";
import { ThemeSection } from "../../../components/shared/ThemeSection";
import { ThemeCard } from "../../../components/shared/ThemeCard";
import { ThemeHeading } from "../../../components/shared/ThemeHeading";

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
      {bodyText && bodyText.length > 0 && (
        <div className="mt-4 mb-2 mx-auto max-w-xl md:max-w-2xl">
          <ThemeCard variant="full">
            <div
              className={`text-sm md:text-base leading-6 md:leading-7 whitespace-pre-wrap ${
                expanded ? "line-clamp-none" : "line-clamp-8"
              }`}
            >
              <Markdown>{bodyText}</Markdown>
            </div>

            {bodyText && bodyText.length > 220 && (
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

export default TextSection;

import Markdown from "react-markdown";
import { SeeMoreButton } from "./SeeMoreButton";

interface TextSectionProps {
  title?: string;
  subheading?: string;
  bodyText?: string;
  colorTheme?: string;
}

export const TextSection = ({
  title,
  subheading,
  bodyText,
  colorTheme = "#662D91",
}: TextSectionProps) => {
  const [expanded, setExpanded] = useState(false);

  if (!title && !subheading && !bodyText) return null;

  return (
    <section className="relative">
      <div className="px-4 py-14">
        <div className="text-center ">
          {title && (
            <h2
              className="text-2xl md:text-3xl mb-2"
              style={{ color: colorTheme }}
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
          <div className="bg-white mt-4 mb-2 shadow-sm rounded-2xl p-5 md:p-8 mx-auto max-w-xl md:max-w-2xl border border-gray-100">
            <div
              className={`text-sm md:text-base leading-6 md:leading-7 text-gray-700 whitespace-pre-wrap ${
                expanded ? "line-clamp-none" : "line-clamp-8"
              }`}
              style={{ color: colorTheme }}
            >
              <Markdown>{bodyText}</Markdown>
            </div>

            {bodyText && bodyText.length > 220 && (
              <SeeMoreButton
                expanded={expanded}
                onToggle={() => setExpanded((v) => !v)}
                colorTheme={colorTheme}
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

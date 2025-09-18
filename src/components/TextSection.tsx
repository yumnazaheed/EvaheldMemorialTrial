import Markdown from "react-markdown";

interface TextSectionProps {
  title: string;
  subheading: string;
  bodyText: string;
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
    <section
      className="relative"
      style={{
        backgroundColor: `${colorTheme}20`,
      }}
    >
      <div className="absolute -top-[1px] left-0 w-full overflow-hidden leading-[0] bg-gray-50">
        <svg
          className="relative block w-full h-[30px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 30"
        >
          <path
            d="M0,0 C300,30 900,30 1200,0 L1200,30 L0,30 Z"
            fill={`${colorTheme}20`}
          />
        </svg>
      </div>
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
            <div className="mt-5 flex justify-center">
              <button
                className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs md:text-sm font-semibold transition-colors"
                style={{
                  color: colorTheme,
                  backgroundColor: `${colorTheme}20`,
                  borderColor: `${colorTheme}40`,
                  borderWidth: 1,
                }}
                onClick={() => setExpanded((v) => !v)}
                type="button"
              >
                {expanded ? "See less" : "See more"} {expanded ? "▴" : "▾"}
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="absolute -bottom-[1px] left-0 w-full overflow-hidden leading-[0] bg-gray-50">
        <svg
          className="relative block w-full h-[30px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 30"
        >
          <path
            d="M0,30 C300,0 900,0 1200,30 L1200,0 L0,0 Z"
            fill={`${colorTheme}20`}
          />
        </svg>
      </div>
    </section>
  );
};

// React import for useState without importing React in jsx runtime projects
import { useState } from "react";

export default TextSection;

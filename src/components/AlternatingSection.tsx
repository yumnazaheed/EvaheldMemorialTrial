import type { ReactNode } from "react";

interface AlternatingSectionProps {
  children: ReactNode;
  colorTheme?: string;
  hasBackground?: boolean;
}

export const AlternatingSection = ({
  children,
  colorTheme = "#662D91",
  hasBackground = true,
}: AlternatingSectionProps) => {
  return (
    <div
      className="relative"
      style={{
        backgroundColor: hasBackground ? `${colorTheme}20` : "transparent",
      }}
    >
      {hasBackground && (
        <>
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
        </>
      )}
      {children}
    </div>
  );
};

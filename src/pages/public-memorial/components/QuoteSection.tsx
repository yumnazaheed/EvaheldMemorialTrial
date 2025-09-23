import { useTheme } from "../../../contexts/ThemeContext";

interface QuoteSectionProps {
  quote?: string;
}

export const QuoteSection = ({ quote }: QuoteSectionProps) => {
  const { theme } = useTheme();

  if (!quote) return null;

  return (
    <div className="max-w-xs md:max-w-sm mx-auto mb-6">
      <p
        className="text-sm md:text-base italic leading-relaxed text-center"
        style={{
          color: theme.colors.muted,
          fontFamily: theme.typography.bodyFont,
        }}
      >
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
};

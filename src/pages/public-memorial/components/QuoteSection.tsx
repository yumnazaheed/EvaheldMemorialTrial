interface QuoteSectionProps {
  quote?: string;
}

export const QuoteSection = ({ quote }: QuoteSectionProps) => {
  if (!quote) return null;

  return (
    <div className="max-w-xs md:max-w-sm mx-auto mb-6">
      <p className="text-gray-500 text-sm md:text-base italic leading-relaxed text-center">
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
};

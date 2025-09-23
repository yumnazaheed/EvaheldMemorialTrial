import { useTheme } from "../../../contexts/ThemeContext";

interface MemorialHeaderSectionProps {
  memorialHeader?: string;
}

export const MemorialHeaderSection = ({
  memorialHeader,
}: MemorialHeaderSectionProps) => {
  const { theme } = useTheme();

  if (!memorialHeader) return null;

  return (
    <p
      className="text-xs md:text-base font-medium mb-2"
      style={{
        color: theme.colors.muted,
        fontFamily: theme.typography.bodyFont,
      }}
    >
      {memorialHeader}
    </p>
  );
};

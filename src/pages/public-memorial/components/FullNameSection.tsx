import { useTheme } from "../../../contexts/ThemeContext";

interface FullNameSectionProps {
  fullName?: string;
  fullName2?: string;
}

export const FullNameSection = ({
  fullName,
  fullName2,
}: FullNameSectionProps) => {
  const { theme } = useTheme();
  if (!fullName) return null;

  return (
    <h1
      className="text-4xl md:text-5xl lg:text-6xl mb-3"
      style={{
        color: theme.colors.primary,
        fontFamily: theme.typography.headingFont,
        fontWeight: theme.typography.headingWeight,
      }}
    >
      {fullName} {fullName2 && `& ${fullName2}`}
    </h1>
  );
};

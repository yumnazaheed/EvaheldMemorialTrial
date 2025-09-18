interface FullNameSectionProps {
  fullName?: string;
  colorTheme?: string;
}

export const FullNameSection = ({
  fullName,
  colorTheme,
}: FullNameSectionProps) => {
  if (!fullName) return null;

  return (
    <h1
      className="text-4xl md:text-5xl lg:text-6xl font-light mb-3"
      style={{ color: colorTheme }}
    >
      {fullName}
    </h1>
  );
};

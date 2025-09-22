interface MemorialHeaderSectionProps {
  memorialHeader?: string;
}

export const MemorialHeaderSection = ({
  memorialHeader,
}: MemorialHeaderSectionProps) => {
  if (!memorialHeader) return null;

  return (
    <p className="text-gray-600 text-xs md:text-base font-medium mb-2">
      {memorialHeader}
    </p>
  );
};

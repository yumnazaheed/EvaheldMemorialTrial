interface DatesSectionProps {
  dob?: string;
  dod?: string;
}

export const DatesSection = ({ dob, dod }: DatesSectionProps) => {
  if (!dob || !dod) return null;

  return (
    <p className="text-gray-600 text-xs md:text-xs mb-6">
      {new Date(dob).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}{" "}
      —{" "}
      {new Date(dod).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}
    </p>
  );
};

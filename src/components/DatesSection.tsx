interface DatesSectionProps {
  dob?: string;
  dod?: string;
  dob2?: string;
  dod2?: string;
}

export const DatesSection = ({ dob, dod, dob2, dod2 }: DatesSectionProps) => {
  if (!dob || !dod) return null;

  return (
    <p
      className={`text-gray-600 text-xs md:text-xs mb-6 ${
        dob2 ? "flex items-center justify-center" : ""
      }`}
    >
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
      {dob2 && dod2 && (
        <div className="border-l-2 border-gray-300 pl-4 ml-4">
          {new Date(dob2).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}{" "}
          —{" "}
          {new Date(dod2).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
      )}
    </p>
  );
};

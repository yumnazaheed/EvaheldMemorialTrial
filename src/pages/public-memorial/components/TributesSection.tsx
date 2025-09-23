import { useNavigate, useParams } from "react-router";
import { timeAgo, getInitials } from "../../../utils/timeAgo";
import { FaPlus } from "react-icons/fa";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";
import { ThemeSection } from "../../../components/shared/ThemeSection";
import { ThemeCard } from "../../../components/shared/ThemeCard";
import { ThemeHeading } from "../../../components/shared/ThemeHeading";

interface Tributes {
  date?: string;
  name?: string;
  relationship?: string;
  category?: string;
  preview?: boolean;
  text?: string;
  photo?: string;
}

interface TributesSectionProps {
  title?: string;
  subheading?: string;
  category?: string;
  tributes?: Tributes[];
  memorial?: any; // Memorial data for navigation
}

export const TributesSection = ({
  title,
  subheading,
  tributes = [],
  memorial,
}: TributesSectionProps) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { slug } = useParams();

  // Filter tributes that have preview: true, or if no preview field exists, show first few
  const previewTributes = tributes.filter(
    (tribute) =>
      tribute.preview === true ||
      (tribute.preview === undefined && tributes.indexOf(tribute) < 3)
  );

  if (previewTributes.length === 0) return null;

  return (
    <ThemeSection className="max-w-md mx-auto md:max-w-2xl lg:max-w-4xl">
      <div className="text-center">
        {title && (
          <ThemeHeading level={2} className="mb-2">
            {title}
          </ThemeHeading>
        )}
        {subheading && (
          <p
            className="text-xs md:text-sm mb-4"
            style={{ color: theme.colors.muted }}
          >
            {subheading}
          </p>
        )}
      </div>
      <div className="w-full flex justify-center">
        <button
          className="inline-flex w-full cursor-pointer justify-center max-w-md  items-center gap-2 mb-4 rounded-md px-4 py-2 text-sm font-semibold transition-colors hover:opacity-90"
          style={{
            backgroundColor: theme.colors.primary,
            color: "white",
          }}
        >
          <FaPlus /> Add Your Tribute
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {previewTributes.map((tribute, index) => (
          <ThemeCard key={index} className="relative" variant="default">
            {/* Time ago in top right */}
            {tribute.date && (
              <div
                className="absolute top-3 right-3 text-xs"
                style={{ color: theme.colors.muted }}
              >
                {timeAgo(tribute.date)}
              </div>
            )}

            {/* Header with photo and name */}
            <div className="flex items-center gap-3 mb-3">
              {tribute.photo ? (
                <img
                  src={tribute.photo}
                  alt={tribute.name || "Tribute author"}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                  style={{ backgroundColor: theme.colors.primary }}
                >
                  {getInitials(tribute.name)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                {tribute.name && (
                  <h3
                    className="font-semibold text-sm truncate"
                    style={{ color: theme.colors.text }}
                  >
                    {tribute.name}
                  </h3>
                )}
                {tribute.relationship && (
                  <p
                    className="text-xs truncate"
                    style={{ color: theme.colors.muted }}
                  >
                    {tribute.relationship}
                  </p>
                )}
              </div>
            </div>

            {/* Text body under the photo */}
            {tribute.text && (
              <div className="ml-0">
                <p
                  className="text-sm leading-relaxed line-clamp-3"
                  style={{ color: theme.colors.text }}
                >
                  {tribute.text}
                </p>
              </div>
            )}
          </ThemeCard>
        ))}
      </div>
      {tributes.length > previewTributes.length && (
        <SeeMoreButton
          text="View All"
          onToggle={() => {
            navigate(`/memorial/${slug}/tributes`, {
              state: {
                memorial,
                tributes,
                title,
              },
            });
          }}
        />
      )}
    </ThemeSection>
  );
};

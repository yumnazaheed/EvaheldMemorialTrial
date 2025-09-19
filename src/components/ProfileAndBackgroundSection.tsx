import { ShareButton } from "./ShareButton";

interface ProfileAndBackgroundSectionProps {
  backgroundPhoto?: string;
  profilePhoto?: string;
  colorTheme?: string;
}

export const ProfileAndBackgroundSection = ({
  backgroundPhoto,
  profilePhoto,
  colorTheme,
}: ProfileAndBackgroundSectionProps) => {
  // Only render if at least one of background or profile photo exists
  if (!backgroundPhoto && !profilePhoto) return null;

  return (
    <div className="relative">
      {/* Background Image */}
      <div
        className={`relative w-full ${
          backgroundPhoto ? "h-64 md:h-80" : "h-34"
        } bg-cover bg-center ${
          backgroundPhoto ? "bg-gray-100" : "bg-transparent"
        }`}
        style={
          backgroundPhoto
            ? {
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${backgroundPhoto})`,
              }
            : undefined
        }
      >
        {/* Share Button - positioned in top right */}
        <div className="absolute top-4 right-4 z-10">
          <ShareButton colorTheme={colorTheme} />
        </div>
      </div>

      {/* Profile Photo - positioned over background */}
      {profilePhoto && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8 md:translate-y-10">
          <div
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg bg-cover bg-center bg-gray-200"
            style={{ backgroundImage: `url(${profilePhoto})` }}
          />
        </div>
      )}

      {/* Share Button for when there's no background photo */}
      {!backgroundPhoto && profilePhoto && (
        <div className="absolute top-4 right-4 z-10">
          <ShareButton colorTheme={colorTheme} />
        </div>
      )}
    </div>
  );
};

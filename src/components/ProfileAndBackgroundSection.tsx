interface ProfileAndBackgroundSectionProps {
  backgroundPhoto?: string;
  profilePhoto?: string;
}

export const ProfileAndBackgroundSection = ({
  backgroundPhoto,
  profilePhoto,
}: ProfileAndBackgroundSectionProps) => {
  // Only render if at least one of background or profile photo exists
  if (!backgroundPhoto && !profilePhoto) return null;

  return (
    <div className="relative">
      {/* Background Image */}
      {backgroundPhoto && (
        <div
          className="relative w-full h-64 md:h-80 bg-cover bg-center bg-gray-100"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${backgroundPhoto})`,
          }}
        />
      )}

      {/* Profile Photo - positioned over background */}
      {profilePhoto && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8 md:translate-y-10">
          <div
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg bg-cover bg-center bg-gray-200"
            style={{ backgroundImage: `url(${profilePhoto})` }}
          />
        </div>
      )}
    </div>
  );
};

interface LocationItemProps {
  title: string;
  location: string;
  colorTheme?: string;
  showBorder?: boolean;
}

const LocationItem = ({
  title,
  location,
  colorTheme,
  showBorder,
}: LocationItemProps) => (
  <div
    className={`flex flex-col items-center ${
      showBorder ? "border-r border-gray-200" : ""
    } px-4`}
  >
    <h3
      className="font-semibold text-xs md:text-base mb-2 whitespace-nowrap text-center"
      style={{ color: colorTheme }}
    >
      {title}
    </h3>
    <p className="text-gray-700 text-xs md:text-base text-center">{location}</p>
  </div>
);

interface LocationSectionProps {
  birthLocation?: string;
  burialLocation?: string;
  deathLocation?: string;
  birthLocation2?: string;
  burialLocation2?: string;
  deathLocation2?: string;
  colorTheme?: string;
}

export const LocationSection = ({
  birthLocation,
  burialLocation,
  deathLocation,
  birthLocation2,
  burialLocation2,
  deathLocation2,
  colorTheme,
}: LocationSectionProps) => {
  // Helper function to determine if locations should be combined
  const getCombinedLocation = (loc1?: string, loc2?: string) => {
    if (!loc1 && !loc2) return null;
    if (!loc1) return loc2;
    if (!loc2) return loc1;
    if (loc1 === loc2) return loc1; // Same location, show only once
    return `${loc1} / ${loc2}`; // Different locations, show both
  };

  const combinedBirthLocation = getCombinedLocation(
    birthLocation,
    birthLocation2
  );
  const combinedBurialLocation = getCombinedLocation(
    burialLocation,
    burialLocation2
  );
  const combinedDeathLocation = getCombinedLocation(
    deathLocation,
    deathLocation2
  );

  // Only render if at least one location is provided
  if (
    !combinedBirthLocation &&
    !combinedBurialLocation &&
    !combinedDeathLocation
  )
    return null;

  // Count how many locations we have to determine grid layout
  const locationCount = [
    combinedBirthLocation,
    combinedBurialLocation,
    combinedDeathLocation,
  ].filter(Boolean).length;

  // Determine grid classes based on number of locations
  const gridClasses =
    locationCount === 1
      ? "grid grid-cols-1 justify-center"
      : locationCount === 2
      ? "grid grid-cols-2 gap-4"
      : "grid grid-cols-3 gap-4";

  return (
    <div className="border-gray-100 p-2 md:p-8 mb-8">
      <div className={gridClasses}>
        {/* Birth Location */}
        {combinedBirthLocation && (
          <LocationItem
            title="Birth Location"
            location={combinedBirthLocation}
            colorTheme={colorTheme}
            showBorder={!!(combinedBurialLocation || combinedDeathLocation)}
          />
        )}

        {/* Burial Location */}
        {combinedBurialLocation && (
          <LocationItem
            title="Burial Location"
            location={combinedBurialLocation}
            colorTheme={colorTheme}
            showBorder={!!combinedDeathLocation}
          />
        )}

        {/* Death Location */}
        {combinedDeathLocation && (
          <LocationItem
            title="Death Location"
            location={combinedDeathLocation}
            colorTheme={colorTheme}
            showBorder={false}
          />
        )}
      </div>
    </div>
  );
};

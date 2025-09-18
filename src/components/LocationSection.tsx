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
  colorTheme?: string;
}

export const LocationSection = ({
  birthLocation,
  burialLocation,
  deathLocation,
  colorTheme,
}: LocationSectionProps) => {
  // Only render if at least one location is provided
  if (!birthLocation && !burialLocation && !deathLocation) return null;

  return (
    <div className="border-gray-100 p-2 md:p-8 mb-8">
      <div className="flex justify-center">
        {/* Birth Location */}
        {birthLocation && (
          <LocationItem
            title="Birth Location"
            location={birthLocation}
            colorTheme={colorTheme}
            showBorder={!!(burialLocation || deathLocation)}
          />
        )}

        {/* Burial Location */}
        {burialLocation && (
          <LocationItem
            title="Burial Location"
            location={burialLocation}
            colorTheme={colorTheme}
            showBorder={!!deathLocation}
          />
        )}

        {/* Death Location */}
        {deathLocation && (
          <LocationItem
            title="Death Location"
            location={deathLocation}
            colorTheme={colorTheme}
            showBorder={false}
          />
        )}
      </div>
    </div>
  );
};

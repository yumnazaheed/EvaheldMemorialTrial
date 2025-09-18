import { useLoaderData } from "react-router";
import { loadMemorial } from "../lib/loader";
import type { Memorial } from "../lib/types";

const MemorialPage = () => {
  const { memorial } = useLoaderData<typeof loadMemorial>() as {
    memorial: Memorial;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Background Image Section */}
      <div
        className="relative w-full h-64 md:h-80 bg-cover bg-center bg-gray-100"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${memorial.backgroundPhoto})`,
        }}
      ></div>

      {/* Main Content Container */}
      <div className="max-w-md mx-auto md:max-w-2xl lg:max-w-4xl px-4">
        {/* Profile Section */}
        <div className="relative -mt-16 md:-mt-20 flex flex-col items-center">
          {/* Profile Photo */}
          <div
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg bg-cover bg-center bg-gray-200"
            style={{ backgroundImage: `url(${memorial.profilePhoto})` }}
          ></div>

          {/* Memorial Header */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm md:text-base font-medium">
              {memorial.memorialHeader}
            </p>

            {/* Name */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-light mt-2 mb-3"
              style={{ color: memorial.colorTheme }}
            >
              {memorial.fullName}
            </h1>

            {/* Dates */}
            <p className="text-gray-600 text-xs md:text-sm mb-6">
              {new Date(memorial.dob).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}{" "}
              —{" "}
              {new Date(memorial.dod).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>

            {/* Quote */}
            <div className="max-w-xs md:max-w-sm mx-auto mb-8">
              <p className="text-gray-500 text-sm md:text-base italic leading-relaxed text-center">
                "The best and most beautiful things in the world cannot be seen
                or even touched — they must be felt with the heart."
              </p>
            </div>
          </div>
        </div>

        {/* Location Information */}
        <div className="border-gray-100 p-2 md:p-8 mb-8">
          <div className="flex justify-center">
            {/* Birth Location */}
            <div className="flex flex-col items-center border-r border-gray-200 px-4">
              <h3
                className="font-semibold text-sm md:text-base mb-2 whitespace-nowrap text-center"
                style={{ color: memorial.colorTheme }}
              >
                Birth Location
              </h3>
              <p className="text-gray-700 text-sm md:text-base text-center">
                {memorial.birthLocation}
              </p>
            </div>

            {/* Burial Location */}
            <div className="flex flex-col items-center border-r border-gray-200 px-4">
              <h3
                className="font-semibold text-sm md:text-base mb-2 whitespace-nowrap text-center"
                style={{ color: memorial.colorTheme }}
              >
                Burial Location
              </h3>
              <p className="text-gray-700 text-sm md:text-base text-center">
                {memorial.burialLocation}
              </p>
            </div>

            {/* Death Location */}
            <div className="flex flex-col items-center px-4">
              <h3
                className="font-semibold text-sm md:text-base mb-2 whitespace-nowrap text-center"
                style={{ color: memorial.colorTheme }}
              >
                Death Location
              </h3>
              <p className="text-gray-700 text-sm md:text-base text-center">
                {memorial.deathLocation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemorialPage;

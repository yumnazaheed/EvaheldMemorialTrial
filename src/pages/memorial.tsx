import { useLoaderData } from "react-router";
import { loadMemorial } from "../lib/loader";
import type { Memorial } from "../lib/types";
import { ProfileAndBackgroundSection } from "../components/ProfileAndBackgroundSection";
import { MemorialHeaderSection } from "../components/MemorialHeaderSection";
import { FullNameSection } from "../components/FullNameSection";
import { DatesSection } from "../components/DatesSection";
import { QuoteSection } from "../components/QuoteSection";
import { LocationSection } from "@/components/LocationSection";
import { FloatingActionButtons } from "../components/FloatingActionButton";
import { TextSection } from "../components/TextSection";
import type { Section } from "../lib/types";

const MemorialPage = () => {
  const { memorial } = useLoaderData<typeof loadMemorial>() as {
    memorial: Memorial;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ProfileAndBackgroundSection
        backgroundPhoto={memorial.backgroundPhoto}
        profilePhoto={memorial.profilePhoto}
      />
      <div className="max-w-md mx-auto md:max-w-2xl lg:max-w-4xl px-4 mt-12">
        <div className="text-center">
          <MemorialHeaderSection memorialHeader={memorial.memorialHeader} />

          <FullNameSection
            fullName={memorial.fullName}
            colorTheme={memorial.colorTheme}
          />

          <DatesSection dob={memorial.dob} dod={memorial.dod} />

          <QuoteSection quote={memorial.quote} />
        </div>

        <LocationSection
          birthLocation={memorial.birthLocation}
          burialLocation={memorial.burialLocation}
          deathLocation={memorial.deathLocation}
          colorTheme={memorial.colorTheme}
        />
      </div>
      {memorial.sections?.map((section: Section, index: number) => {
        if (section.type === "textSection") {
          const s = section as any;
          return (
            <TextSection
              key={`text-${index}`}
              title={s.title}
              subheading={s.subheading}
              bodyText={s.bodyText}
              colorTheme={memorial.colorTheme}
            />
          );
        }
        return null;
      })}
      <FloatingActionButtons
        colorTheme={memorial.colorTheme}
        showCondolences={memorial.actionButtons.sendCondolences}
        showTribute={true}
        onCondolencesClick={() => {
          // Handle send condolences action
          console.log("Send condolences clicked");
        }}
        onTributeClick={() => {
          // Handle add tribute action
          console.log("Add tribute clicked");
        }}
      />
    </div>
  );
};

export default MemorialPage;

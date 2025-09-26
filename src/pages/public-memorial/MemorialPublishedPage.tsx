import { useLoaderData, useParams } from "react-router";
import { useEffect, useState } from "react";
import { loadMemorial } from "../../lib/loader";
import type { Memorial } from "../../lib/types";
import { ProfileAndBackgroundSection } from "./components/ProfileAndBackgroundSection";
import { MemorialHeaderSection } from "./components/MemorialHeaderSection";
import { FullNameSection } from "./components/FullNameSection";
import { DatesSection } from "./components/DatesSection";
import { QuoteSection } from "./components/QuoteSection";
import { LocationSection } from "./components/LocationSection";
import { FloatingActionButtons } from "./components/FloatingActionButton";
import { TextSection } from "./components/TextSection";
import { AlternatingSection } from "./components/AlternatingSection";
import { FadeInOnScroll } from "./components/FadeInOnScroll";
import type {
  Section,
  TextSection as TextSectionType,
  AlbumSection as AlbumSectionType,
  TimelineSection as TimelineSectionType,
  FamilyTreeSection as FamilyTreeSectionType,
  ContentSliderSection as ContentSliderSectionType,
  TributesSection as TributesSectionType,
} from "../../lib/types";
import { AlbumSection } from "./components/AlbumSection";
import { TimelineSection } from "./components/TimelineSection";
import { FamilyTreeSection } from "./components/FamilyTreeSection";
import { ContentSliderSection } from "./components/ContentSliderSection";
import { TributesSection } from "./components/TributesSection";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { ShareButton } from "./components/ShareButton"; // ✅ added import

// Shared component that can be used with or without router
export const MemorialContent = ({
  memorial,
  slug,
}: {
  memorial: Memorial;
  slug?: string;
}) => {
  // Track if this memorial has been visited before to prevent animation replay
  const [hasBeenVisited, setHasBeenVisited] = useState(false);

  useEffect(() => {
    if (slug) {
      const visitKey = `memorial-visited-${slug}`;
      const visited = sessionStorage.getItem(visitKey);

      if (visited) {
        setHasBeenVisited(true);
      } else {
        sessionStorage.setItem(visitKey, "true");
      }
    }
  }, [slug]);

  const allSections = [
    ...(memorial.sections
      ?.sort((a, b) => a.order - b.order)
      .map((section: Section) => {
        if (section.type === "textSection") {
          const s = section as TextSectionType;
          return (
            <TextSection
              key={`text-${section.order}`}
              title={s.title}
              subheading={s.subheading}
              bodyText={s.bodyText}
            />
          );
        }

        if (section.type === "albumSection") {
          const s = section as AlbumSectionType;
          return (
            <AlbumSection
              key={`album-${section.order}`}
              title={s.title}
              subheading={s.subheading}
              photos={s.photos}
            />
          );
        }

        if (section.type === "timelineSection") {
          const s = section as TimelineSectionType;
          return (
            <TimelineSection
              key={`timeline-${section.order}`}
              title={s.title}
              subheading={s.subheading}
              events={s.events}
            />
          );
        }

        if (section.type === "familyTreeSection") {
          const s = section as FamilyTreeSectionType;
          return (
            <FamilyTreeSection
              key={`family-tree-${section.order}`}
              title={s.title}
              subheading={s.subheading}
              members={s.members}
            />
          );
        }

        if (section.type === "contentSliderSection") {
          const s = section as ContentSliderSectionType;
          return (
            <ContentSliderSection
              key={`content-slider-${section.order}`}
              title={s.title}
              subheading={s.subheading}
              content={s.content}
            />
          );
        }

        if (section.type === "tributesSection") {
          const s = section as TributesSectionType;
          return (
            <TributesSection
              key={`tributes-preview-${section.order}`}
              title={s.title}
              subheading={s.subheading}
              category={s.category}
              tributes={s.tributes}
              memorial={memorial}
            />
          );
        }

        return null;
      }) || []),
  ];

  return (
    <ThemeProvider themeId={memorial.themeId}>
      <div className="min-h-screen">
        <FadeInOnScroll skipAnimation={hasBeenVisited}>
          <ProfileAndBackgroundSection
            key="profile-background"
            backgroundPhoto={memorial.backgroundPhoto}
            profilePhoto={memorial.profilePhoto}
          />
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2} skipAnimation={hasBeenVisited}>
          <div
            key="header-section"
            className="max-w-md mx-auto md:max-w-2xl lg:max-w-4xl px-4 mt-12"
          >
            <div className="text-center">
              <FadeInOnScroll delay={0.3} skipAnimation={hasBeenVisited}>
                <MemorialHeaderSection
                  memorialHeader={memorial.memorialHeader}
                />
              </FadeInOnScroll>
              <FadeInOnScroll delay={0.4} skipAnimation={hasBeenVisited}>
                <FullNameSection
                  fullName={memorial.fullName}
                  fullName2={memorial.fullName2}
                />
              </FadeInOnScroll>
              <FadeInOnScroll delay={0.5} skipAnimation={hasBeenVisited}>
                <DatesSection
                  dob={memorial.dob}
                  dod={memorial.dod}
                  dob2={memorial.dob2}
                  dod2={memorial.dod2}
                />
              </FadeInOnScroll>

              {/* ✅ Share button under the name & dates */}
              <div className="mt-4 flex justify-center">
                <ShareButton />
              </div>

              <FadeInOnScroll delay={0.6} skipAnimation={hasBeenVisited}>
                <QuoteSection quote={memorial.quote} />
              </FadeInOnScroll>
            </div>
            <FadeInOnScroll delay={0.7} skipAnimation={hasBeenVisited}>
              <LocationSection
                birthLocation={memorial.birthLocation}
                burialLocation={memorial.burialLocation}
                deathLocation={memorial.deathLocation}
                birthLocation2={memorial.birthLocation2}
                burialLocation2={memorial.burialLocation2}
                deathLocation2={memorial.deathLocation2}
              />
            </FadeInOnScroll>
          </div>
        </FadeInOnScroll>

        {allSections
          .filter((section) => section !== null)
          .map((section, index) => {
            const hasBackground = index % 2 === 0;
            return (
              <FadeInOnScroll
                key={`alternating-${index}`}
                delay={0}
                skipAnimation={hasBeenVisited}
              >
                <AlternatingSection hasBackground={hasBackground}>
                  {section}
                </AlternatingSection>
              </FadeInOnScroll>
            );
          })}

        <FloatingActionButtons
          showCondolences={memorial.actionButtons?.sendCondolences}
          showTribute={memorial.actionButtons?.addTribute}
        />

        {/* Footer */}
        <footer className="py-8">
          <div className="max-w-md mx-auto md:max-w-2xl lg:max-w-4xl px-4">
            <div className="text-center text-gray-600 text-sm">
              <p className="flex items-center justify-center gap-1">
                © Evaheld Memorials, made with{" "}
                <svg
                  className={`w-4 h-4`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>{" "}
                by Evaheld
              </p>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
};

// Original router-based component
const MemorialPublishedPage = () => {
  const { memorial } = useLoaderData<typeof loadMemorial>() as {
    memorial: Memorial;
  };
  const { slug } = useParams();

  return <MemorialContent memorial={memorial} slug={slug} />;
};

export default MemorialPublishedPage;

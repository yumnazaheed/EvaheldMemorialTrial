import { useState, useRef, useEffect } from "react";
import type { TimelineEvent } from "../../../lib/types";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";

interface TimelineSectionProps {
  title?: string;
  subheading?: string;
  events?: TimelineEvent[];
}

export const TimelineSection = ({
  title,
  subheading,
  events,
}: TimelineSectionProps) => {
  const { theme } = useTheme();
  if (!title && !subheading && !events) return null;

  const [expanded, setExpanded] = useState(false);
  const [decadePositions, setDecadePositions] = useState<
    Record<number, { start: number; end: number }>
  >({});
  const timelineRef = useRef<HTMLDivElement>(null);
  const eventRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Helper function to extract year from date string
  const getYearFromDate = (dateStr: string): number => {
    const year =
      new Date(dateStr).getFullYear() ||
      parseInt(dateStr.match(/\b\d{4}\b/)?.[0] || "0");
    return year;
  };

  // Helper function to get decade from year
  const getDecade = (year: number): number => {
    return Math.floor(year / 10) * 10;
  };

  // Group events by decade
  const eventsByDecade =
    events?.reduce((acc, event) => {
      const year = getYearFromDate(event.date);
      const decade = getDecade(year);
      if (!acc[decade]) {
        acc[decade] = [];
      }
      acc[decade].push(event);
      return acc;
    }, {} as Record<number, TimelineEvent[]>) || {};

  // Sort decades
  const sortedDecades = Object.keys(eventsByDecade)
    .map(Number)
    .sort((a, b) => a - b);

  // Filter decades based on expanded state - only show first decade if not expanded
  const displayedDecades = expanded ? sortedDecades : sortedDecades.slice(0, 1);

  // Check if we need the "see more" button (more than 1 decade)
  const needsExpansion = sortedDecades.length > 1;

  // Flatten events back with decade markers for displayed decades
  const eventsWithDecades = displayedDecades.flatMap((decade) => {
    const decadeEvents = eventsByDecade[decade];
    return decadeEvents.map((event, idx) => ({
      ...event,
      decade,
      isFirstInDecade: idx === 0,
      isLastInDecade: idx === decadeEvents.length - 1,
    }));
  });

  useEffect(() => {
    const calculatePositions = () => {
      if (!timelineRef.current) return;

      const timelineRect = timelineRef.current.getBoundingClientRect();
      const positions: Record<number, { start: number; end: number }> = {};

      sortedDecades.forEach((decade) => {
        const firstEventIdx = eventsWithDecades.findIndex(
          (event: (typeof eventsWithDecades)[0]) => event.decade === decade
        );
        const lastEventIdx =
          eventsWithDecades
            .map((event, idx) => ({ event, idx }))
            .filter(({ event }) => event.decade === decade)
            .pop()?.idx ?? firstEventIdx;

        const firstEventRef = eventRefs.current[firstEventIdx];
        const lastEventRef = eventRefs.current[lastEventIdx];

        if (firstEventRef && lastEventRef) {
          const firstRect = firstEventRef.getBoundingClientRect();
          const lastRect = lastEventRef.getBoundingClientRect();

          // Start position: top of first event's card
          const startPos = firstRect.top - timelineRect.top - 8; // 8px above the card

          // End position: middle of last event's horizontal line (exact center)
          const endPos = lastRect.top - timelineRect.top + lastRect.height / 2;

          positions[decade] = { start: startPos, end: endPos };
        }
      });

      setDecadePositions(positions);
    };

    // Calculate positions after a short delay to ensure DOM is rendered
    const timer = setTimeout(calculatePositions, 100);

    // Recalculate on window resize
    window.addEventListener("resize", calculatePositions);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculatePositions);
    };
  }, [events, displayedDecades, eventsByDecade, eventsWithDecades]);

  return (
    <section className="relative">
      <div className="px-4 py-14">
        <div className="text-center ">
          {title && (
            <h2
              className="text-2xl md:text-3xl mb-2"
              style={{
                color: theme.colors.primary,
                fontFamily: theme.typography.headingFont,
                fontWeight: theme.typography.headingWeight,
              }}
            >
              {title}
            </h2>
          )}
          {subheading && (
            <p className="text-xs md:text-sm text-gray-600 mb-2">
              {subheading}
            </p>
          )}
          <div className="mx-auto max-w-xl pt-2" ref={timelineRef}>
            <div className="flex flex-row">
              <div className="relative">
                {/* Vertical line segments for each decade */}
                {displayedDecades.map((decade) => {
                  const position = decadePositions[decade];
                  if (!position) return null;

                  // Get the first event of this decade to show its year
                  const firstEventInDecade = eventsByDecade[decade][0];
                  const firstYearInDecade = getYearFromDate(
                    firstEventInDecade.date
                  );

                  return (
                    <div key={decade}>
                      {/* Decade label at the start */}
                      <div
                        className="absolute left-4 w-10 h-10 text-xs text-white font-medium rounded-full z-10 flex items-center justify-center transform -translate-x-1/2"
                        style={{
                          backgroundColor: theme.colors.primary,
                          top: `${position.start - 20}px`, // Above the first card
                        }}
                      >
                        {firstYearInDecade}
                      </div>
                      {/* Vertical line segment for this decade */}
                      <div
                        className="absolute left-4 w-0.5 z-0"
                        style={{
                          backgroundColor: theme.colors.primary,
                          top: `${position.start + 20}px`, // Start at horizontal line level
                          height: `${position.end - (position.start + 28)}px`,
                        }}
                      ></div>
                    </div>
                  );
                })}
                <div className="w-12"></div>
              </div>
              <div className="flex flex-col relative z-10 pt-10">
                {eventsWithDecades.map((event, idx) => (
                  <div
                    key={idx}
                    className={`relative ${
                      event.isLastInDecade ? "mb-12" : "mb-6"
                    }`}
                    ref={(el) => {
                      eventRefs.current[idx] = el;
                    }}
                  >
                    {/* Horizontal connecting line */}
                    <div
                      className="absolute left-0 top-1/2 w-8 h-0.5 -translate-y-1/2 -translate-x-8 z-20"
                      style={{ backgroundColor: theme.colors.primary }}
                    ></div>
                    <div className="flex flex-col bg-white rounded-xl shadow border border-gray-100 overflow-hidden break-inside-avoid relative">
                      {event.photo && (
                        <img
                          src={event.photo}
                          alt={event.caption}
                          className="w-full h-auto object-cover block"
                          style={{ maxWidth: "100%", height: "auto" }}
                        />
                      )}
                      <div
                        className={`p-4 ${!event.photo ? "rounded-t-xl" : ""}`}
                      >
                        <p className="text-xs text-gray-700">{event.caption}</p>
                      </div>
                    </div>
                    <div
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-11 z-20 text-xs"
                      style={{ color: theme.colors.primary }}
                    >
                      {getYearFromDate(event.date)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="relative">
                <div className="w-12"></div>
              </div>
            </div>
          </div>
          {needsExpansion && (
            <SeeMoreButton
              expanded={expanded}
              onToggle={() => setExpanded((v) => !v)}
            />
          )}
        </div>
      </div>
    </section>
  );
};

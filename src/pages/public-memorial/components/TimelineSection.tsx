import { useState, useRef, useEffect } from "react";
import { ThemeSection } from "./ThemeSection";
import { ThemeCard } from "./ThemeCard";
import { ThemeHeading } from "./ThemeHeading";
import { useTheme } from "../../../contexts/ThemeContext";
import type { TimelineEvent } from "../../../lib/types";

interface TimelineSectionProps {
  title?: string;
  subheading?: string;
  events?: TimelineEvent[];
}

export const TimelineSection = ({ title, subheading, events }: TimelineSectionProps) => {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEvent, setModalEvent] = useState<TimelineEvent | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!events || events.length === 0) return null;

  // Hardcoded descriptions for demo
  const descriptions: Record<string, string> = {
    "event1": "This was a very special moment, full of joy and celebration.",
    "event2": "An important milestone that marked the start of something new.",
    "event3": "A memory cherished by everyone involved in this journey.",
    "event4": "This milestone represents growth and learning for all participants."
  };

  // Group events by year
  const eventsByYear = events.reduce((acc, event) => {
    const year = new Date(event.date).getFullYear();
    if (!acc[year]) acc[year] = [];
    acc[year].push(event);
    return acc;
  }, {} as Record<number, TimelineEvent[]>);

  const sortedYears = Object.keys(eventsByYear)
    .map(Number)
    .sort((a, b) => a - b);

  const allEvents = sortedYears.flatMap((year) => eventsByYear[year]);

  // Group years by decade
  const eventsByDecade: Record<number, TimelineEvent[]> = {};
  allEvents.forEach((event) => {
    const year = new Date(event.date).getFullYear();
    const decade = Math.floor(year / 10) * 10;
    if (!eventsByDecade[decade]) eventsByDecade[decade] = [];
    eventsByDecade[decade].push(event);
  });

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const item = scrollRef.current.children[index] as HTMLElement;
    scrollRef.current.scrollTo({
      left: item.offsetLeft - scrollRef.current.offsetWidth / 2 + item.offsetWidth / 2,
      behavior: "smooth",
    });
    setCurrentIndex(index);
  };

  useEffect(() => {
    scrollToIndex(0); // center first milestone on load
  }, []);

  const handleNext = () => {
    if (currentIndex < allEvents.length - 1) scrollToIndex(currentIndex + 1);
  };
  const handlePrev = () => {
    if (currentIndex > 0) scrollToIndex(currentIndex - 1);
  };

  const handleImageClick = (event: TimelineEvent) => {
    setModalEvent(event);
    setModalOpen(true);
  };

  return (
    <ThemeSection>
      <div className="text-center relative">
        {title && <ThemeHeading level={2}>{title}</ThemeHeading>}
        {subheading && (
          <p className="text-sm mb-4" style={{ color: theme.colors.muted }}>
            {subheading}
          </p>
        )}

        {/* Image slider */}
        <div className="relative w-full max-w-3xl mx-auto">
          <div
            className="overflow-x-hidden flex gap-4 pb-4"
            ref={scrollRef}
          >
            {allEvents.map((event, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-full md:w-64 cursor-pointer relative transition-transform duration-300"
              >
                <ThemeCard>
                  {event.photo && (
                    <img
                      src={event.photo}
                      alt={event.caption}
                      className="w-full h-40 object-cover mb-2 rounded"
                    />
                  )}
                  <p className="text-xs text-gray-800">{event.caption}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(event.date).toLocaleDateString()}
                  </p>

                  {/* Pop-up icon */}
                  <button
                    className="absolute top-2 right-2 w-8 h-8"
                    onClick={() => handleImageClick(event)}
                    title="View milestone"
                  >

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                    >
                      <circle cx="12" cy="12" r="10" fill="#888888" />

                      <line
                        x1="8"
                        y1="16"
                        x2="16"
                        y2="8"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <polyline
                        points="12,8 16,8 16,12"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>



                  </button>
                </ThemeCard>
              </div>
            ))}
          </div>

          {/* Next/Prev buttons */}
        
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-[#007bff] text-white rounded-full p-3 text-lg z-10 hover:bg-blue-700"
          >
            &#8592;
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-[#007bff] text-white rounded-full p-3 text-lg z-10 hover:bg-blue-700"
          >
            &#8594;
          </button>

        </div>

        {/* Horizontal timeline grouped by decade */}
        <div className="mt-6 flex items-center justify-center gap-6 overflow-x-auto px-4">
          {Object.keys(eventsByDecade)
            .map(Number)
            .sort((a, b) => a - b)
            .map((decade) => (
              <div key={decade} className="flex items-center gap-2">
                {/* Decade circle */}
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                  {decade}s
                </div>
                {/* Milestone circles */}
                <div className="flex gap-2">
                  {eventsByDecade[decade].map((event, idx) => {
                    const globalIdx = allEvents.indexOf(event);
                    return (
                      <button
                        key={idx}
                        onClick={() => scrollToIndex(globalIdx)}
                        className={`w-3 h-3 rounded-full ${
                          globalIdx === currentIndex ? "bg-blue-600" : "bg-gray-400"
                        }`}
                        title={event.caption}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
        </div>

        {/* Modal */}
        {modalOpen && modalEvent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
            <div className="bg-white rounded-lg max-w-lg w-full p-4 relative flex flex-col">
              {/* Prominent X button */}
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 font-bold text-2xl w-12 h-12 flex items-center justify-center rounded-full shadow-lg"
              >
                &#10005;
              </button>

              {modalEvent.photo && (
                <img
                  src={modalEvent.photo}
                  alt={modalEvent.caption}
                  className="w-full h-64 object-cover rounded mb-4"
                />
              )}
              <p className="text-sm font-semibold">{modalEvent.caption}</p>
              <p className="text-xs text-gray-500 mb-2">
                {new Date(modalEvent.date).toLocaleDateString()}
              </p>
              <p className="text-xs text-gray-700 mb-2">
                {modalEvent.caption? descriptions[modalEvent.caption.toLowerCase().replace(/\s/g, "")]
                : "This space can be used to describe the milestone."}

              </p>

              {/* Comments Section */}
              <div className="mt-2 flex flex-col gap-2 flex-1">
                <div className="flex-1 overflow-y-auto max-h-32 border rounded p-2">
                  {modalEvent.comments?.length ? (
                    modalEvent.comments.map((c, i) => (
                      <div key={i} className="text-xs mb-1">
                        <span className="font-semibold">{c.author}:</span> {c.text}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400">No comments yet.</p>
                  )}
                </div>
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    className="flex-1 border rounded px-2 py-1 text-xs"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value.trim() !== "") {
                        const newComment = {
                          author: "You",
                          text: e.currentTarget.value,
                        };
                        modalEvent.comments = modalEvent.comments || [];
                        modalEvent.comments.push(newComment);
                        e.currentTarget.value = "";
                        setModalEvent({ ...modalEvent });
                      }
                    }}
                  />
                  <button className="bg-blue-600 text-white text-xs px-3 py-1 rounded">
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ThemeSection>
  );
};

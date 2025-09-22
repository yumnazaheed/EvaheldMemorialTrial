import { useState, useMemo, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, Filter } from "lucide-react";
import { timeAgo, getInitials } from "../../utils/timeAgo";
import type { Memorial } from "../../lib/types";
import { FaPlus } from "react-icons/fa";
import { ThemeProvider, useTheme } from "../../contexts/ThemeContext";

// Component for expandable text with see more/less functionality
const ExpandableText = ({
  text,
  maxLength = 200,
}: {
  text: string;
  maxLength?: number;
}) => {
  const { theme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  if (text.length <= maxLength) {
    return <p className="text-gray-700 text-sm leading-relaxed">{text}</p>;
  }

  const truncatedText = text.slice(0, maxLength).trim() + "...";

  return (
    <div>
      <p className="text-gray-700 text-sm leading-relaxed">
        {isExpanded ? text : truncatedText}
      </p>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-xs font-medium mt-1 hover:underline transition-colors"
        style={{ color: theme.colors.primary }}
      >
        {isExpanded ? "See less" : "See more"}
      </button>
    </div>
  );
};

interface Tributes {
  date?: string;
  name?: string;
  relationship?: string;
  category?: string;
  preview?: boolean;
  text?: string;
  photo?: string;
}

const TributesPublishedPageContent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { theme } = useTheme();

  // Get memorial data and tributes from location state or load from API
  const memorial = location.state?.memorial as Memorial;
  const tributes = (location.state?.tributes as Tributes[]) || [];
  const title = location.state?.title as string;

  // Get unique categories from tributes
  const categories = useMemo(() => {
    const cats = new Set<string>();
    tributes.forEach((tribute) => {
      if (tribute.category) {
        cats.add(tribute.category);
      } else if (tribute.relationship) {
        // Use relationship as category if no explicit category
        cats.add(tribute.relationship);
      }
    });
    return Array.from(cats).sort();
  }, [tributes]);

  // Filter tributes based on selected category
  const filteredTributes = useMemo(() => {
    if (selectedCategory === "all") {
      return tributes;
    }
    return tributes.filter(
      (tribute) =>
        tribute.category === selectedCategory ||
        tribute.relationship === selectedCategory
    );
  }, [tributes, selectedCategory]);

  const handleBack = () => {
    navigate(-1);
  };

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex items-center justify-between md:justify-start md:gap-4 border-b border-gray-200 p-4">
          <div
            className="flex items-center gap-4 cursor-pointer"
            onClick={handleBack}
          >
            {memorial?.profilePhoto ? (
              <img
                src={memorial.profilePhoto}
                alt={memorial.fullName || "Profile"}
                className="w-14 h-14 rounded-full object-cover border-3 shadow-md"
                style={{ borderColor: theme.colors.primary }}
              />
            ) : (
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-semibold shadow-md"
                style={{ backgroundColor: theme.colors.primary }}
              >
                {memorial?.fullName
                  ? memorial.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                  : "M"}
              </div>
            )}
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {memorial?.fullName || "Memorial"}
              </h2>
            </div>
          </div>
          <button
            onClick={handleBack}
            className="inline-flex items-center cursor-pointer gap-2 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-all duration-200 border border-gray-200"
            style={{
              color: theme.colors.primary,
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-4">
          {/* Profile Navbar */}

          <div className="flex flex-col md:flex-row justify-between gap-4">
            <h1
              className="text-2xl font-bold text-center md:text-left"
              style={{ color: theme.colors.primary }}
            >
              {title || "Tributes"}
            </h1>

            {/* Category Filter Row */}
            {categories.length > 0 && (
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border w-full md:w-48 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-opacity-50 bg-white"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {filteredTributes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No tributes found for this category.
            </p>
          </div>
        ) : (
          <div>
            <div className="w-full flex justify-between items-center">
              <div className=" items-center justify-between mb-4 hidden md:flex">
                <p className="text-gray-600 text-sm">
                  {filteredTributes.length} Tribute
                  {filteredTributes.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                className="inline-flex w-full cursor-pointer justify-center md:w-max  items-center gap-2 mb-4 rounded-md px-4 py-2 text-sm font-semibold transition-colors hover:opacity-90"
                style={{
                  backgroundColor: theme.colors.primary,
                  color: "white",
                }}
              >
                <FaPlus /> Add Your Tribute
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTributes.map((tribute, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 relative hover:shadow-md transition-shadow"
                >
                  {/* Time ago in top right */}
                  {tribute.date && (
                    <div className="absolute top-3 right-3 text-xs text-gray-500">
                      {timeAgo(tribute.date)}
                    </div>
                  )}

                  {/* Header with photo and name */}
                  <div className="flex items-center gap-3 mb-3">
                    {tribute.photo ? (
                      <img
                        src={tribute.photo}
                        alt={tribute.name || "Tribute author"}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      />
                    ) : (
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                        style={{ backgroundColor: theme.colors.primary }}
                      >
                        {getInitials(tribute.name)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      {tribute.name && (
                        <h3 className="font-semibold text-gray-900 text-base truncate">
                          {tribute.name}
                        </h3>
                      )}
                      <div className="flex gap-2 text-sm text-gray-600">
                        {tribute.relationship && (
                          <span className="truncate">
                            {tribute.relationship}
                          </span>
                        )}
                        {tribute.category &&
                          tribute.category !== tribute.relationship && (
                            <>
                              {tribute.relationship && <span>•</span>}
                              <span className="truncate">
                                {tribute.category}
                              </span>
                            </>
                          )}
                      </div>
                    </div>
                  </div>

                  {/* Text body under the photo */}
                  {tribute.text && (
                    <div className="ml-0">
                      <ExpandableText text={tribute.text} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TributesPublishedPage = () => {
  const location = useLocation();
  const memorial = location.state?.memorial as Memorial;
  const themeId = memorial?.themeId || "traditional-elegance";

  return (
    <ThemeProvider themeId={themeId}>
      <TributesPublishedPageContent />
    </ThemeProvider>
  );
};

export default TributesPublishedPage;

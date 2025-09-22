import { useState, useRef, useEffect } from "react";
import type { FamilyTreeMember } from "../../../lib/types";
import { SeeMoreButton } from "./SeeMoreButton";
import { useTheme } from "../../../contexts/ThemeContext";

interface FamilyTreeSectionProps {
  title?: string;
  subheading?: string;
  members?: FamilyTreeMember[];
}

// Family relationship categories with their relationships and display order
const FAMILY_CATEGORIES = [
  {
    category: "parents",
    relations: [
      "mother",
      "father",
      "stepmother",
      "stepfather",
      "adoptive mother",
      "adoptive father",
    ],
    rank: 1,
    displayName: "Parents",
  },
  {
    category: "children",
    relations: [
      "son",
      "daughter",
      "stepson",
      "stepdaughter",
      "adopted son",
      "adopted daughter",
    ],
    rank: 2,
    displayName: "Children",
  },
  {
    category: "siblings",
    relations: [
      "brother",
      "sister",
      "half-brother",
      "half-sister",
      "stepbrother",
      "stepsister",
    ],
    rank: 3,
    displayName: "Siblings",
  },
  {
    category: "spouse",
    relations: ["husband", "wife", "partner"],
    rank: 4,
    displayName: "Spouse & Partner",
  },
  {
    category: "grandparents",
    relations: ["grandmother", "grandfather"],
    rank: 5,
    displayName: "Grandparents",
  },
  {
    category: "grandchildren",
    relations: ["grandson", "granddaughter"],
    rank: 6,
    displayName: "Grandchildren",
  },
  {
    category: "aunts_uncles",
    relations: ["aunt", "uncle", "great-aunt", "great-uncle"],
    rank: 7,
    displayName: "Aunts & Uncles",
  },
  {
    category: "nieces_nephews",
    relations: ["niece", "nephew"],
    rank: 8,
    displayName: "Nieces & Nephews",
  },
  {
    category: "cousins",
    relations: ["cousin"],
    rank: 9,
    displayName: "Cousins",
  },
  {
    category: "in_laws",
    relations: [
      "mother-in-law",
      "father-in-law",
      "sister-in-law",
      "brother-in-law",
      "son-in-law",
      "daughter-in-law",
    ],
    rank: 10,
    displayName: "In-Laws",
  },
  {
    category: "extended",
    relations: ["godfather", "godmother", "godson", "goddaughter"],
    rank: 11,
    displayName: "Extended Family",
  },
];

export const FamilyTreeSection = ({
  title = "Family Tree",
  subheading,
  members = [],
}: FamilyTreeSectionProps) => {
  const { theme } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [needsExpansion, setNeedsExpansion] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  if (!members || members.length === 0) return null;

  // Group members by category based on their relationship
  const groupedMembers = FAMILY_CATEGORIES.reduce((acc, category) => {
    const categoryMembers = members.filter(
      (member) =>
        member.relationship &&
        category.relations.some(
          (relation) =>
            relation.toLowerCase() === member.relationship?.toLowerCase()
        )
    );

    if (categoryMembers.length > 0) {
      acc.push({
        ...category,
        members: categoryMembers,
      });
    }

    return acc;
  }, [] as Array<(typeof FAMILY_CATEGORIES)[0] & { members: FamilyTreeMember[] }>);

  // Sort by rank
  groupedMembers.sort((a, b) => a.rank - b.rank);

  if (groupedMembers.length === 0) return null;

  // Calculate if we need expansion
  useEffect(() => {
    // Mobile: Show expansion if more than 2 sections
    // Desktop: Show expansion if more than 2 rows worth of content (6 items per row, so 12 total items)
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setNeedsExpansion(groupedMembers.length > 2);
    } else {
      // Count total items across all groups
      const totalItems = groupedMembers.reduce(
        (sum, group) => sum + group.members.length,
        0
      );
      // Desktop shows 3 items per row, so 2 rows = 6 items
      setNeedsExpansion(totalItems > 5);
    }
  }, [groupedMembers]);

  // Determine what to show based on expansion state
  const getVisibleContent = () => {
    if (!needsExpansion || expanded) {
      return groupedMembers;
    }

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      // Mobile: Show first 2 sections
      return groupedMembers.slice(0, 2);
    } else {
      // Desktop: Show items up to 2 rows (6 items)
      const visibleGroups = [];
      let itemCount = 0;

      for (const group of groupedMembers) {
        if (itemCount >= 5) break;

        const remainingSlots = 5 - itemCount;
        if (group.members.length <= remainingSlots) {
          // Include entire group
          visibleGroups.push(group);
          itemCount += group.members.length;
        } else {
          // Partial group
          visibleGroups.push({
            ...group,
            members: group.members.slice(0, remainingSlots),
          });
          itemCount = 5;
          break;
        }
      }

      return visibleGroups;
    }
  };

  const visibleContent = getVisibleContent();

  return (
    <section className="relative">
      <div className="px-4 py-14">
        <div className="text-center">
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
        </div>

        <div ref={contentRef} className="mt-8 space-y-8">
          {visibleContent.map((group) => (
            <div key={group.category} className="mx-auto max-w-6xl">
              <h3
                className="text-lg md:text-xl font-medium mb-4 text-center"
                style={{ color: theme.colors.primary }}
              >
                {group.displayName}
              </h3>

              {/* Mobile: Horizontal scrollable container */}
              <div className="relative max-w-xl mx-auto md:hidden">
                <div className="grid grid-flow-col auto-cols-[9rem] gap-4 overflow-x-auto pb-4 px-4 scrollbar-hide">
                  {group.members.map((member, idx) => (
                    <div key={`${group.category}-${idx}`} className="min-w-0">
                      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center hover:shadow-md transition-shadow h-full flex flex-col justify-between">
                        {/* Top section - Profile photo */}
                        <div className="flex-shrink-0">
                          <img
                            src={
                              member.photo ||
                              `https://picsum.photos/120/120?random=${
                                idx + group.rank * 100
                              }`
                            }
                            alt={member.name || "Family member"}
                            className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-gray-100 mb-3"
                          />
                        </div>

                        {/* Middle section - Name and relationship */}
                        <div className="flex-1 flex flex-col justify-center space-y-1">
                          {/* Name */}
                          {member.name && (
                            <h4 className="text-sm font-medium text-gray-900 leading-tight">
                              {member.name}
                            </h4>
                          )}

                          {/* Relationship */}
                          {member.relationship && (
                            <p
                              className="text-xs capitalize font-medium"
                              style={{ color: theme.colors.primary }}
                            >
                              {member.relationship}
                            </p>
                          )}
                        </div>

                        {/* Bottom section - Date of birth */}
                        <div className="flex-shrink-0">
                          {member.dob && (
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(member.dob).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                }
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop: Grid layout with 3 cards per row */}
              <div className="hidden md:block relative max-w-2xl mx-auto">
                <div className="flex flex-wrap justify-center gap-6 px-4">
                  {group.members.map((member, idx) => (
                    <div key={`${group.category}-${idx}`} className="w-40">
                      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center hover:shadow-md transition-shadow h-full flex flex-col justify-between">
                        {/* Top section - Profile photo */}
                        <div className="flex-shrink-0">
                          <img
                            src={
                              member.photo ||
                              `https://picsum.photos/120/120?random=${
                                idx + group.rank * 100
                              }`
                            }
                            alt={member.name || "Family member"}
                            className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-gray-100 mb-3"
                          />
                        </div>

                        {/* Middle section - Name and relationship */}
                        <div className="flex-1 flex flex-col justify-center space-y-1">
                          {/* Name */}
                          {member.name && (
                            <h4 className="text-base font-medium text-gray-900 leading-tight">
                              {member.name}
                            </h4>
                          )}

                          {/* Relationship */}
                          {member.relationship && (
                            <p
                              className="text-sm capitalize font-medium"
                              style={{ color: theme.colors.primary }}
                            >
                              {member.relationship}
                            </p>
                          )}
                        </div>

                        {/* Bottom section - Date of birth */}
                        <div className="flex-shrink-0">
                          {member.dob && (
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(member.dob).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                }
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {needsExpansion && (
          <SeeMoreButton
            expanded={expanded}
            onToggle={() => setExpanded((v) => !v)}
          />
        )}
      </div>
    </section>
  );
};

import React, { useState, useEffect } from "react";
import { ThemeSelector } from "./components/ThemeSelector";
import { getDefaultTheme } from "../../lib/themes";
import { fetchMemorialBySlug } from "@/lib/api";
import { MemorialContent } from "./MemorialPublishedPage";
import type { Memorial } from "../../lib/types";

const ThemeDemoPage: React.FC = () => {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    getDefaultTheme().id
  );
  const [demoMemorial, setDemoMemorial] = useState<Memorial | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDemoData = async () => {
      try {
        // Use jose-costa as the demo memorial since jane-smith doesn't exist
        const memorial = await fetchMemorialBySlug("jose-costa");
        setDemoMemorial(memorial);
      } catch (error) {
        console.error("Failed to load demo memorial:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDemoData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Memorial Theme Gallery
        </h1>
        <p className="text-gray-600 mt-2">
          Explore our collection of 30 unique memorial themes. Each theme offers
          a distinct visual style, typography, and layout to create a meaningful
          tribute.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)]">
        {/* Left Sidebar - Controls and Information */}
        <div className="w-full lg:w-80 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col overflow-y-auto max-h-[40vh] lg:max-h-none">
          {/* Theme Selector */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Select Theme
            </h2>
            <ThemeSelector
              currentThemeId={selectedThemeId}
              onThemeChange={setSelectedThemeId}
            />
          </div>
        </div>

        {/* Right Side - Live Preview */}
        <div className="flex-1 bg-gray-100 overflow-hidden">
          <div className="h-full">
            {loading ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading memorial...</p>
                </div>
              </div>
            ) : demoMemorial ? (
              <div className="h-full overflow-y-auto bg-white">
                <MemorialContent
                  memorial={{
                    ...demoMemorial,
                    themeId: selectedThemeId, // Override theme to show the selected theme
                  }}
                  slug="theme-demo"
                />
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <p className="text-gray-600">Failed to load memorial data</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeDemoPage;

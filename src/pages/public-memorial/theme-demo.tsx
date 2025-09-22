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

          {/* Theme Information */}
          <div className="p-6 flex-1 hidden lg:block">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Theme Features
            </h3>
            <div className="space-y-6 text-sm">
              <div>
                <h4 className="font-medium text-gray-800 mb-3">Categories</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Classic (8 themes)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Modern (8 themes)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                    Nature (7 themes)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                    Artistic (7 themes)
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">
                  Customization
                </h4>
                <ul className="text-gray-600 space-y-2">
                  <li>• Unique color palettes</li>
                  <li>• Custom typography</li>
                  <li>• Layout variations</li>
                  <li>• Visual effects</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">Components</h4>
                <ul className="text-gray-600 space-y-2">
                  <li>• Profile photo shapes</li>
                  <li>• Button styles</li>
                  <li>• Card designs</li>
                  <li>• Shadow effects</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">Features</h4>
                <ul className="text-gray-600 space-y-2">
                  <li>• Mobile optimized</li>
                  <li>• Tablet friendly</li>
                  <li>• Desktop enhanced</li>
                  <li>• Accessibility focused</li>
                </ul>
              </div>
            </div>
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

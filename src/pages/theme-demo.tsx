import React, { useState } from "react";
import { ThemeSelector } from "../components/ThemeSelector";
import { ThemeProvider } from "../contexts/ThemeContext";
import { TextSection } from "../components/TextSection";
import { FullNameSection } from "../components/FullNameSection";
import { ProfileAndBackgroundSection } from "../components/ProfileAndBackgroundSection";
import { getDefaultTheme } from "../lib/themes";

const ThemeDemoPage: React.FC = () => {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    getDefaultTheme().id
  );

  const demoMemorial = {
    fullName: "Jane Smith",
    backgroundPhoto:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=60",
    profilePhoto: "https://i.pravatar.cc/200?img=25",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Memorial Theme Gallery
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            Explore our collection of 30 unique memorial themes. Each theme
            offers a distinct visual style, typography, and layout to create a
            meaningful tribute.
          </p>
        </div>

        {/* Theme Selector */}
        <div className="mb-12">
          <ThemeSelector
            currentThemeId={selectedThemeId}
            onThemeChange={setSelectedThemeId}
          />
        </div>

        {/* Live Preview */}
        <div className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Live Preview
            </h2>
            <div className="border rounded-lg overflow-hidden">
              <ThemeProvider themeId={selectedThemeId}>
                <div className="min-h-[600px]">
                  <ProfileAndBackgroundSection
                    backgroundPhoto={demoMemorial.backgroundPhoto}
                    profilePhoto={demoMemorial.profilePhoto}
                  />

                  <div className="px-4 py-8">
                    <div className="text-center max-w-2xl mx-auto">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2">
                          In Loving Memory
                        </p>
                      </div>

                      <FullNameSection fullName={demoMemorial.fullName} />

                      <div className="mb-6">
                        <p className="text-gray-600">
                          March 15, 1945 - September 22, 2023
                        </p>
                      </div>

                      <div className="mb-8">
                        <p className="text-lg italic text-gray-700">
                          "The best and most beautiful things in the world
                          cannot be seen or even touched — they must be felt
                          with the heart."
                        </p>
                      </div>
                    </div>
                  </div>

                  <TextSection
                    title="A Life Well Lived"
                    subheading="Remembering Jane's incredible journey"
                    bodyText="Jane Smith was a remarkable woman who touched the lives of everyone she met. Her kindness, wisdom, and unwavering strength inspired all who knew her. She dedicated her life to helping others, volunteering at local charities, and raising a beautiful family.

Her legacy lives on through her three children, seven grandchildren, and the countless lives she impacted throughout her 78 years. Jane's memory will forever be cherished by those who were fortunate enough to know her gentle spirit and loving heart."
                  />
                </div>
              </ThemeProvider>
            </div>
          </div>
        </div>

        {/* Theme Information */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-blue-900 mb-4">
            Theme Features
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Categories</h4>
              <ul className="text-blue-700 space-y-1">
                <li>• Classic (8 themes)</li>
                <li>• Modern (8 themes)</li>
                <li>• Nature (7 themes)</li>
                <li>• Artistic (7 themes)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Customization</h4>
              <ul className="text-blue-700 space-y-1">
                <li>• Unique color palettes</li>
                <li>• Custom typography</li>
                <li>• Layout variations</li>
                <li>• Visual effects</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Components</h4>
              <ul className="text-blue-700 space-y-1">
                <li>• Profile photo shapes</li>
                <li>• Button styles</li>
                <li>• Card designs</li>
                <li>• Shadow effects</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Responsive</h4>
              <ul className="text-blue-700 space-y-1">
                <li>• Mobile optimized</li>
                <li>• Tablet friendly</li>
                <li>• Desktop enhanced</li>
                <li>• Accessibility focused</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeDemoPage;

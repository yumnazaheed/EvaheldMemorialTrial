import { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";

interface ShareButtonProps {
  colorTheme?: string;
}

export const ShareButton = ({ colorTheme = "#6b7280" }: ShareButtonProps) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: url,
        });
      } catch (error) {
        // If sharing fails, fall back to copying to clipboard
        handleCopyToClipboard(url);
      }
    } else {
      // Fallback to copying to clipboard
      handleCopyToClipboard(url);
    }
  };

  const handleCopyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setShowTooltip(true);
      setTimeout(() => {
        setCopied(false);
        setShowTooltip(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleShare}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => !copied && setShowTooltip(false)}
        className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 hover:scale-105"
        style={{
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
        aria-label="Share memorial"
      >
        {copied ? (
          <Check className="w-4 h-4" style={{ color: colorTheme }} />
        ) : (
          <Share2 className="w-4 h-4" style={{ color: colorTheme }} />
        )}
      </button>

      {/* Tooltip */}
      {showTooltip && (
        <div
          className="absolute top-full right-0 mt-2 bg-white/90 text-white font-medium text-sm px-4 py-2 rounded-lg shadow-sm backdrop-blur-sm whitespace-nowrap z-50 animate-in fade-in-0 zoom-in-95 duration-200"
          style={{
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          {copied ? (
            <span
              className="flex items-center gap-2"
              style={{ color: colorTheme }}
            >
              <Copy className="w-3 h-3 " style={{ color: colorTheme }} />
              Link copied!
            </span>
          ) : (
            <span style={{ color: colorTheme }}>Share memorial</span>
          )}
          <div
            className="absolute -top-1 right-3 w-2 h-2 rotate-45"
            style={{ backgroundColor: colorTheme }}
          ></div>
        </div>
      )}
    </div>
  );
};

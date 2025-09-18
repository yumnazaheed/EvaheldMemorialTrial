import { FaDove, FaShare } from "react-icons/fa";

interface FloatingActionButtonsProps {
  colorTheme?: string;
  onCondolencesClick?: () => void;
  onShareClick?: () => void;
  showCondolences?: boolean;
  showShare?: boolean;
}

export const FloatingActionButtons = ({
  colorTheme,
  onCondolencesClick,
  onShareClick,
  showCondolences = false,
  showShare = false,
}: FloatingActionButtonsProps) => {
  const hasButtons = showCondolences || showShare;
  if (!hasButtons) return null;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-center gap-4 z-50">
      {showShare && (
        <button
          onClick={onShareClick}
          className="w-10 h-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center bg-gray-400 hover:bg-gray-500"
          aria-label="Share Memorial"
        >
          <FaShare className="text-white text-sm" />
        </button>
      )}

      {showCondolences && (
        <button
          onClick={onCondolencesClick}
          className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center"
          style={{ backgroundColor: colorTheme }}
          aria-label="Send Condolences"
        >
          <FaDove className="text-white text-xl" />
        </button>
      )}
    </div>
  );
};

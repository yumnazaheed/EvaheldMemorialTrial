import { FaDove, FaPlus } from "react-icons/fa";
import { ImQuill } from "react-icons/im";
import { FaHeart } from "react-icons/fa6";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingActionButtonsProps {
  colorTheme?: string;
  onCondolencesClick?: () => void;
  onTributeClick?: () => void;
  showCondolences?: boolean;
  showTribute?: boolean;
}

export const FloatingActionButtons = ({
  colorTheme = "#6b7280",
  onCondolencesClick,
  onTributeClick,
  showCondolences = true,
  showTribute = true,
}: FloatingActionButtonsProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleMainButtonInteraction = () => {
    setIsExpanded(!isExpanded);
  };

  const handleMouseEnter = () => {
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    setIsExpanded(false);
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-50"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <AnimatePresence>
        {isExpanded && showTribute && (
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{
              duration: 0.2,
              delay: isExpanded ? 0.1 : 0.1,
            }}
          >
            <span
              className="text-white font-medium text-sm px-4 py-2 rounded-lg shadow-sm backdrop-blur-sm whitespace-nowrap"
              style={{
                backgroundColor: colorTheme,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
            >
              Add Tribute
            </span>
            <motion.button
              onClick={() => {
                onTributeClick?.();
                setIsExpanded(false);
              }}
              style={{
                backgroundColor: colorTheme,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
              className="w-14 h-14 rounded-full flex items-center justify-center text-white"
              aria-label="Add Tribute"
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
            >
              <FaHeart className="text-xl" />
            </motion.button>
          </motion.div>
        )}

        {isExpanded && showCondolences && (
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{
              duration: 0.2,
              delay: isExpanded ? 0 : 0,
            }}
          >
            <span
              className="text-white font-medium text-sm px-4 py-2 rounded-lg shadow-sm backdrop-blur-sm whitespace-nowrap"
              style={{
                backgroundColor: colorTheme,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
            >
              Send Condolences
            </span>
            <motion.button
              onClick={() => {
                onCondolencesClick?.();
                setIsExpanded(false);
              }}
              style={{
                backgroundColor: colorTheme,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
              className="w-14 h-14 rounded-full flex items-center justify-center text-white"
              aria-label="Send Condolences"
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
            >
              <FaDove className="text-xl" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleMainButtonInteraction}
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          backgroundColor: colorTheme,
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        }}
        aria-label="More Actions"
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.2 },
        }}
      >
        <motion.div
          animate={{ rotate: isExpanded ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-white"
        >
          <AnimatePresence mode="wait">
            {isExpanded ? (
              <motion.div
                key="plus"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FaPlus className="text-xl" />
              </motion.div>
            ) : (
              <motion.div
                key="quill"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ImQuill className="text-xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.button>
    </motion.div>
  );
};

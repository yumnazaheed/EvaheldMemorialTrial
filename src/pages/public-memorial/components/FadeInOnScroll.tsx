import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  skipAnimation?: boolean;
}

export const FadeInOnScroll = ({
  children,
  delay = 0,
  className = "",
  skipAnimation = false,
}: FadeInOnScrollProps) => {
  // If animations should be skipped, just return children in a div
  if (skipAnimation) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} // Trigger when 10% of element is visible
      transition={{
        duration: 0.6, // Faster animation
        delay,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smooth animation
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

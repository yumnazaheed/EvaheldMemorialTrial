import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const FadeInOnScroll = ({
  children,
  delay = 0,
  className = "",
}: FadeInOnScrollProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -400px 0px" }} // Trigger earlier when approaching element
      transition={{
        duration: 0.3, // Faster animation
        delay,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smooth animation
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

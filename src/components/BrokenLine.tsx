import { motion } from "motion/react";

export const BrokenLine = ({ className = "" }: { className?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative h-12 flex items-center justify-center overflow-hidden ${className}`}
    >
      <div className="broken-line opacity-40 w-full" />
    </motion.div>
  );
};

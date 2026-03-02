import { motion } from "motion/react";
import { Globe } from "lucide-react";

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center gap-1 font-display font-bold tracking-tighter ${className}`}
    >
      <span>WRLDWDE</span>
      <div className="relative flex items-center">
        <span className="relative">
          I
          <motion.div 
            className="absolute -top-3 left-1/2 -translate-x-1/2 text-blue-500"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Globe size={14} strokeWidth={2.5} />
          </motion.div>
        </span>
        <span>nc</span>
      </div>
    </motion.div>
  );
};

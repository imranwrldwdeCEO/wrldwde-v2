import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const LiquidClick = () => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setRipples((prev) => [...prev, newRipple]);
      
      // Clean up ripple after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 1000);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <svg className="hidden">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div style={{ filter: 'url(#liquid-goo)' }}>
        <AnimatePresence>
          {ripples.map((ripple) => (
            <div key={ripple.id}>
              {/* Primary refractive ring */}
              <motion.div
                initial={{ 
                  scale: 0, 
                  opacity: 0.8,
                  x: ripple.x,
                  y: ripple.y,
                  translateX: "-50%",
                  translateY: "-50%"
                }}
                animate={{ 
                  scale: 15, 
                  opacity: 0 
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-12 h-12 bg-white/20 rounded-full blur-sm"
                style={{ left: 0, top: 0 }}
              />
              {/* Secondary wave */}
              <motion.div
                initial={{ 
                  scale: 0, 
                  opacity: 0.4,
                  x: ripple.x,
                  y: ripple.y,
                  translateX: "-50%",
                  translateY: "-50%"
                }}
                animate={{ 
                  scale: 10, 
                  opacity: 0 
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
                className="absolute w-10 h-10 border-2 border-white/30 rounded-full"
                style={{ left: 0, top: 0 }}
              />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

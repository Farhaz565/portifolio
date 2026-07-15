import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const RevealMask = ({ children }: { children: React.ReactNode }) => {
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    const handleFirstMove = () => {
      if (!hasMoved) {
        setHasMoved(true);
        window.removeEventListener('mousemove', handleFirstMove);
      }
    };
    window.addEventListener('mousemove', handleFirstMove);
    return () => window.removeEventListener('mousemove', handleFirstMove);
  }, [hasMoved]);

  return (
    <>
      <AnimatePresence>
        {!hasMoved && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#090909]"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-white/50 text-sm tracking-widest uppercase font-light"
            >
              Move mouse to explore
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={hasMoved ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        {children}
      </motion.div>
    </>
  );
};

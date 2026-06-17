import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const GOLDEN_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2 + Math.random() * 4,
  duration: 8 + Math.random() * 12,
  delay: Math.random() * 5,
}));

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background: 'radial-gradient(ellipse at center, #2D1B0E 0%, #1A120B 50%, #0D0805 100%)',
          }}
        >
          {/* Golden dust particles */}
          {GOLDEN_PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background: 'radial-gradient(circle, #FFD700, #B8860B)',
                boxShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative flex flex-col items-center">
            {/* Main text with shimmer */}
            <div className="relative overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="text-7xl md:text-8xl font-bold tracking-wider select-none"
                style={{
                  background: 'linear-gradient(180deg, #FFE87C 0%, #FFD700 30%, #DAA520 60%, #B8860B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 40px rgba(255, 215, 0, 0.3), 0 0 80px rgba(255, 215, 0, 0.1)',
                  fontFamily: '"Georgia", serif',
                }}
              >
                TimeTap
              </motion.h1>

              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 2.5,
                  delay: 0.5,
                  ease: 'easeInOut',
                }}
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.15), transparent)',
                  width: '60%',
                }}
              />
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-amber-400/60 text-sm md:text-base tracking-[0.3em] uppercase mt-2"
              style={{ fontFamily: '"Georgia", serif' }}
            >
              Україна Крізь Час
            </motion.p>

            {/* Golden loader */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-8 relative w-12 h-12"
            >
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-amber-500/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                style={{
                  borderTopColor: '#FFD700',
                  borderRightColor: '#FFD700',
                  boxShadow: '0 0 20px rgba(255, 215, 0, 0.2)',
                }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-amber-400/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{
                  borderBottomColor: '#DAA520',
                  borderLeftColor: '#DAA520',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-amber-400 text-xs font-bold">
                ✦
              </div>
            </motion.div>

            {/* Version */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 2 }}
              className="absolute bottom-[-40px] text-[10px] text-amber-500/30 tracking-widest"
            >
              v2.0.0 · PREMIUM
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useCallback, useState } from 'react';
import { TapEvent, Epoch } from '../types/game';
import { formatNumber } from '../lib/utils';

interface TapAreaProps {
  epoch: Epoch;
  onTap: (x: number, y: number) => void;
  tapEvents: TapEvent[];
  tapPower: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  passiveXp: number;
  currency: number;
  currencyIcon: string;
  energy: number;
  maxEnergy: number;
  onEnergyTap?: () => boolean;
  topOffset?: number;
}

export function TapArea({
  epoch,
  onTap,
  tapEvents,
  tapPower,
  level,
  xp,
  xpToNextLevel,
  passiveXp,
  currency,
  currencyIcon,
  energy,
  maxEnergy,
  onEnergyTap,
  topOffset = 0,
}: TapAreaProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [crossScale, setCrossScale] = useState(1);

  const handleTap = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!areaRef.current) return;

    // Check energy
    if (onEnergyTap) {
      if (!onEnergyTap()) {
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
        if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
        return;
      }
    }

    const rect = areaRef.current.getBoundingClientRect();
    let clientX: number, clientY: number;

    if ('touches' in e) {
      e.preventDefault();
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    onTap(x, y);

    // Cross animation
    setCrossScale(0.85);
    setTimeout(() => setCrossScale(1), 150);

    // Haptic feedback
    if (navigator.vibrate) navigator.vibrate(15);
  }, [onEnergyTap, onTap]);

  const xpPercent = Math.min(100, (xp / xpToNextLevel) * 100);
  const energyPercent = Math.min(100, (energy / maxEnergy) * 100);

  return (
    <div className={`relative flex-shrink-0 flex flex-col skeuo-bg ${isShaking ? 'shake-energy' : ''}`} style={{ height: `calc(50vh - ${topOffset}px)` }}>
      {/* Header stats panel */}
      <div className="p-4 text-white border-b border-amber-900/30">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h2 className="text-sm font-bold skeuo-text-gold">{epoch.name.ua}</h2>
            <p className="text-xs text-amber-500/60">Рівень {level}</p>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold skeuo-text-gold">
              {currencyIcon} {formatNumber(currency)}
            </div>
            <div className="text-[10px] text-amber-500/50">+{formatNumber(passiveXp)}/с XP</div>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="w-full h-1.5 bg-amber-950/50 rounded-full overflow-hidden border border-amber-900/20">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpPercent}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              background: 'linear-gradient(90deg, #FFD700, #FFA500)',
              boxShadow: '0 0 20px rgba(255, 215, 0, 0.2)',
            }}
          />
        </div>
        <div className="flex justify-between text-[10px] mt-0.5 text-amber-500/40">
          <span>{formatNumber(xp)} XP</span>
          <span>{formatNumber(xpToNextLevel)} XP</span>
        </div>
      </div>

      {/* Tap Area with golden cross */}
      <div
        ref={areaRef}
        className={`flex-1 relative overflow-hidden cursor-pointer select-none touch-manipulation ${isShaking ? 'shake-energy' : ''}`}
        onClick={handleTap}
        onTouchStart={handleTap}
        style={{ background: 'radial-gradient(ellipse at center, #2D1B0E 0%, #1A120B 70%, #0D0805 100%)' }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #FFD700 1px, transparent 0)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Central Golden Cross */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center golden-cross-container"
          animate={{ scale: crossScale }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <svg
            width="140"
            height="200"
            viewBox="0 0 140 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_10px_40px_rgba(255,215,0,0.3)]"
          >
            {/* Main cross */}
            <rect x="50" y="0" width="40" height="140" rx="4" fill="url(#crossGold)" />
            <rect x="0" y="50" width="140" height="40" rx="4" fill="url(#crossGold)" />

            {/* Glow */}
            <circle cx="70" cy="70" r="80" fill="url(#glowGold)" opacity="0.1" />
            <circle cx="70" cy="70" r="50" fill="url(#glowGold)" opacity="0.15" />

            {/* Rubies */}
            <circle cx="70" cy="20" r="8" fill="url(#ruby)" />
            <circle cx="70" cy="120" r="8" fill="url(#ruby)" />
            <circle cx="20" cy="70" r="8" fill="url(#ruby)" />
            <circle cx="120" cy="70" r="8" fill="url(#ruby)" />

            {/* Small rubies */}
            <circle cx="45" cy="45" r="5" fill="url(#ruby)" />
            <circle cx="95" cy="45" r="5" fill="url(#ruby)" />
            <circle cx="45" cy="95" r="5" fill="url(#ruby)" />
            <circle cx="95" cy="95" r="5" fill="url(#ruby)" />

            {/* Gradients */}
            <defs>
              <linearGradient id="crossGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFE87C" />
                <stop offset="30%" stopColor="#FFD700" />
                <stop offset="60%" stopColor="#DAA520" />
                <stop offset="100%" stopColor="#B8860B" />
              </linearGradient>
              <radialGradient id="glowGold">
                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ruby">
                <stop offset="0%" stopColor="#FF1744" />
                <stop offset="50%" stopColor="#D50000" />
                <stop offset="100%" stopColor="#8B0000" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Energy progress bar under cross */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-3/4 max-w-xs">
          <div className="energy-bar h-2">
            <motion.div
              className="energy-bar-fill h-full"
              initial={{ width: 0 }}
              animate={{ width: `${energyPercent}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between text-[8px] text-amber-500/40 mt-0.5">
            <span>⚡ {Math.round(energy)}</span>
            <span>/{Math.round(maxEnergy)}</span>
          </div>
        </div>

        {/* Tap Power indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-1.5 rounded-full text-amber-400/70 text-xs backdrop-blur-sm border border-amber-900/20">
          Тап: +{tapPower} XP
        </div>

        {/* Floating Tap Events */}
        <AnimatePresence>
          {tapEvents.map(event => {
            const isBig = event.value >= 100;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 1, y: 0, scale: 0.5 }}
                animate={{ opacity: 0, y: -80, scale: 1.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute pointer-events-none font-bold select-none"
                style={{
                  left: event.x - 20,
                  top: event.y - 20,
                  color: isBig ? '#FFD700' : '#FFE87C',
                  textShadow: isBig
                    ? '0 0 20px rgba(255, 215, 0, 0.6)'
                    : '0 0 10px rgba(255, 215, 0, 0.3)',
                }}
              >
                +{event.value}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

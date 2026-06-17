import { motion } from 'framer-motion';
import { Battery, Zap, Star, RefreshCw } from 'lucide-react';
import { formatNumber } from '../lib/utils';
import { hapticImpact } from '../lib/telegram';

interface EnergyPanelProps {
  energy: number;
  maxEnergy: number;
  upgradeLevel: number;
  upgradeCost: number;
  currency: number;
  onUpgrade: () => boolean;
  onRefillStars: () => void;
  onRefillAd: () => void;
  isRefilling: boolean;
}

export function EnergyPanel({
  energy,
  maxEnergy,
  upgradeLevel,
  upgradeCost,
  currency,
  onUpgrade,
  onRefillStars,
  onRefillAd,
  isRefilling,
}: EnergyPanelProps) {
  const percentage = Math.min(100, (energy / maxEnergy) * 100);
  const canUpgrade = currency >= upgradeCost;

  return (
    <div className="skeuo-glass rounded-2xl p-4 border border-amber-900/20">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Battery className="w-4 h-4 text-amber-400/60" />
          <span className="text-sm font-bold skeuo-text-gold">Енергія</span>
        </div>
        <div className="text-xs text-amber-500/60">
          {Math.round(energy)} / {Math.round(maxEnergy)}
        </div>
      </div>

      {/* Energy bar */}
      <div className="energy-bar h-3 mb-3">
        <motion.div
          className="energy-bar-fill h-full"
          initial={{ width: '0%' }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Upgrade level indicator */}
      {upgradeLevel > 0 && (
        <div className="text-[10px] text-amber-500/40 mb-2 text-center">
          Прокачано: +{upgradeLevel * 50} енергії
        </div>
      )}

      {/* Control buttons */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => {
            hapticImpact('light');
            if (!onUpgrade()) {
              // Show error feedback
            }
          }}
          disabled={!canUpgrade}
          className={`text-xs py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 transition-all ${
            canUpgrade
              ? 'skeuo-button-gold'
              : 'bg-gray-800 text-gray-500 border border-gray-700/50 opacity-50'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Прокачати</span>
          <span className="text-[8px] opacity-70">{formatNumber(upgradeCost)}</span>
        </button>

        <button
          onClick={() => {
            hapticImpact('medium');
            onRefillStars();
          }}
          className="bg-gradient-to-b from-blue-600 to-blue-800 text-white text-xs py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 border border-blue-400/30 shadow-lg shadow-blue-900/20"
        >
          <Star className="w-3.5 h-3.5" />
          <span>Зірки</span>
          <span className="text-[8px] opacity-70">10 ⭐</span>
        </button>

        <button
          onClick={() => {
            hapticImpact('light');
            onRefillAd();
          }}
          disabled={isRefilling}
          className="bg-gradient-to-b from-amber-600 to-amber-800 text-white text-xs py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 border border-amber-400/30 shadow-lg shadow-amber-900/20 disabled:opacity-50"
        >
          {isRefilling ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <span className="text-sm">🎬</span>
          )}
          <span>Реклама</span>
          <span className="text-[8px] opacity-70">+300</span>
        </button>
      </div>
    </div>
  );
}

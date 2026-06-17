import { useState, useCallback } from 'react';
import { Clock, Gift, X, Loader2, Sparkles } from 'lucide-react';
import { initAdsgram, showRewardAd, XP_BOOST_DURATION_MS } from '../services/adsgram';
import { getTelegramUserId } from '../lib/telegram';
import { hapticImpact, hapticNotification } from '../lib/telegram';
import { formatNumber } from '../lib/utils';
import type { AdShowResult } from '../services/adsgram';

interface OfflineRewardModalProps {
  xp: number;
  currency: number;
  currencyIcon: string;
  adsRemaining: number;
  onClaim: (doubled: boolean) => void;
  onRecordAdView?: () => void;
}

export function OfflineRewardModal({
  xp,
  currency,
  currencyIcon,
  adsRemaining,
  onClaim,
  onRecordAdView,
}: OfflineRewardModalProps) {
  const [watchingAd, setWatchingAd] = useState(false);
  const [adError, setAdError] = useState<string | null>(null);
  const [claimed, setClaimed] = useState(false);

  const handleWatchAd = useCallback(async () => {
    if (watchingAd || adsRemaining <= 0) {
      setAdError('Ліміт переглядів вичерпано на сьогодні');
      return;
    }

    const controller = initAdsgram();
    if (!controller) {
      setAdError('AdsGram SDK не завантажено');
      return;
    }

    const telegramId = getTelegramUserId();
    if (!telegramId) {
      setAdError('Помилка авторизації');
      return;
    }

    setWatchingAd(true);
    setAdError(null);
    hapticImpact('medium');

    try {
      const result: AdShowResult = await showRewardAd(controller, telegramId);

      if (result.success && result.boostActivated) {
        hapticNotification('success');
        onClaim(true);
        onRecordAdView?.();
        setClaimed(true);
      } else if (result.error) {
        setAdError(result.error);
        hapticNotification('error');
      }
    } catch (err) {
      console.error('Ad show error:', err);
      setAdError('Сталася помилка');
      hapticNotification('error');
    } finally {
      setWatchingAd(false);
    }
  }, [watchingAd, adsRemaining, onClaim, onRecordAdView]);

  const handleClaim = useCallback(() => {
    hapticNotification('success');
    onClaim(false);
    setClaimed(true);
  }, [onClaim]);

  if (claimed) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-gray-900 rounded-2xl p-5 max-w-sm w-full border border-yellow-500/30 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-400" />
            <h3 className="font-bold text-lg">Пасивний дохід</h3>
          </div>
          <button onClick={handleClaim} className="p-1 hover:bg-gray-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-yellow-900/20 to-amber-900/20 rounded-xl p-4 mb-4 border border-yellow-500/20">
          <div className="text-center mb-3">
            <p className="text-xs text-gray-400 mb-1">Ви заробили поки вас не було:</p>
          </div>
          <div className="flex justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{formatNumber(xp)}</div>
              <div className="text-xs text-gray-500">XP</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{formatNumber(currency)}</div>
              <div className="text-xs text-gray-500">{currencyIcon}</div>
            </div>
          </div>
        </div>

        {adError && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2.5 mb-3 text-red-400 text-sm flex items-center gap-2">
            <X className="w-4 h-4 shrink-0" />
            <span>{adError}</span>
          </div>
        )}

        <div className="space-y-2">
          <button
            onClick={handleClaim}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-bold rounded-xl hover:from-green-400 hover:to-emerald-400 transition-all active:scale-[0.98]"
          >
            Забрати
          </button>

          {adsRemaining > 0 && (
            <button
              onClick={handleWatchAd}
              disabled={watchingAd}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-400 hover:to-pink-400 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {watchingAd ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Завантаження...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Подвоїти за рекламу</span>
                </>
              )}
            </button>
          )}

          {adsRemaining > 0 && (
            <p className="text-xs text-gray-500 text-center">
              Залишилось переглядів сьогодні: <span className="text-amber-400 font-bold">{adsRemaining}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

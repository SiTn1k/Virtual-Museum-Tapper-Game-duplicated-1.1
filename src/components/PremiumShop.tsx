import { useState } from 'react';
import { PREMIUM_PACKAGES } from '../data/premiumShop';
import { Star, Crown, Check } from 'lucide-react';
import { hapticImpact, hapticNotification } from '../lib/telegram';

interface PremiumShopProps {
  purchased: string[];
  onPurchase: (packageId: string, price: number) => Promise<boolean>;
  isLoading?: boolean;
}

export function PremiumShop({ purchased, onPurchase, isLoading }: PremiumShopProps) {
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePurchase = async (pkg: typeof PREMIUM_PACKAGES[0]) => {
    if (purchasing || isLoading) return;

    const alreadyPurchasedCount = purchased.filter(id => id === pkg.id).length;
    if (alreadyPurchasedCount >= pkg.maxPurchases) {
      hapticNotification('warning');
      return;
    }

    setPurchasing(pkg.id);
    setError(null);
    hapticImpact('medium');

    try {
      const success = await onPurchase(pkg.id, pkg.price);
      if (success) {
        hapticNotification('success');
      } else {
        setError('Не вдалося придбати. Спробуйте пізніше.');
        hapticNotification('error');
      }
    } catch (err) {
      setError('Помилка транзакції');
      hapticNotification('error');
    } finally {
      setPurchasing(null);
    }
  };

  const getPurchaseStatus = (pkgId: string) => {
    const count = purchased.filter(id => id === pkgId).length;
    const pkg = PREMIUM_PACKAGES.find(p => p.id === pkgId);
    if (!pkg) return 'available';
    if (count >= pkg.maxPurchases) return 'maxed';
    if (count > 0) return `purchased_${count}`;
    return 'available';
  };

  return (
    <div className="p-3 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Crown className="w-6 h-6 text-yellow-400" />
        <h3 className="font-bold text-lg">⭐ Telegram Stars Shop</h3>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-3">
        {PREMIUM_PACKAGES.map(pkg => {
          const status = getPurchaseStatus(pkg.id);
          const isMaxed = status === 'maxed';
          const count = purchased.filter(id => id === pkg.id).length;
          const remaining = pkg.maxPurchases - count;

          return (
            <div
              key={pkg.id}
              className={`bg-gray-800 rounded-xl p-4 border transition-all ${
                isMaxed
                  ? 'border-green-500/30 opacity-60'
                  : 'border-yellow-500/30 hover:border-yellow-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-4xl">{pkg.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white flex items-center gap-2 flex-wrap">
                    {pkg.name}
                    {isMaxed && (
                      <span className="text-xs bg-green-500 text-black px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" /> Придбано
                      </span>
                    )}
                    {!isMaxed && count > 0 && (
                      <span className="text-xs text-gray-400">
                        ({remaining} залишилось)
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-400 truncate">{pkg.description}</div>
                  {pkg.badge && isMaxed && (
                    <div className="text-xs text-purple-400 mt-1">
                      Бейдж: {pkg.badge}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handlePurchase(pkg)}
                  disabled={isMaxed || purchasing === pkg.id || isLoading}
                  className={`px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shrink-0 ${
                    isMaxed
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-yellow-500 to-amber-500 text-black hover:from-yellow-400 hover:to-amber-400'
                  }`}
                >
                  {purchasing === pkg.id ? (
                    <span className="animate-spin">⏳</span>
                  ) : (
                    <>
                      <Star className="w-4 h-4" />
                      {pkg.price}
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gray-800/50 rounded-xl p-3 text-center">
        <p className="text-xs text-gray-500">
          Оплата через Telegram Stars. Придбати Stars можна у @PremiumBot
        </p>
      </div>
    </div>
  );
}

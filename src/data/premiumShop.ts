export interface PremiumPackage {
  id: string;
  name: string;
  price: number;
  stars: number;
  icon: string;
  description: string;
  type: 'offline_extend' | 'xp_boost_permanent' | 'secret_fragments';
  effect: {
    offlineExtend?: number;
    xpMultiplier?: number;
    fragments?: number;
  };
  maxPurchases: number;
  badge?: string;
}

export const PREMIUM_PACKAGES: PremiumPackage[] = [
  {
    id: 'great_patron',
    name: 'Великий Меценат',
    price: 25,
    stars: 25,
    icon: '🏛️',
    description: 'Офлайн дохід: 6год → 7год назавжди (+1 годину)',
    type: 'offline_extend',
    effect: { offlineExtend: 1 },
    maxPurchases: 3,
  },
  {
    id: 'professor',
    name: 'Професор Археології',
    price: 39,
    stars: 39,
    icon: '📚',
    description: '+30% XP назавжди + унікальний бейдж',
    type: 'xp_boost_permanent',
    effect: { xpMultiplier: 1.30 },
    maxPurchases: 1,
    badge: '👨‍🏫 Професор',
  },
  {
    id: 'secret_expedition',
    name: 'Секретна Експедиція',
    price: 45,
    stars: 45,
    icon: '🗺️',
    description: '3 набори фрагментів секретних артефактів',
    type: 'secret_fragments',
    effect: { fragments: 3 },
    maxPurchases: 3,
  },
];

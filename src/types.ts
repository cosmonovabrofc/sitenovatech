export type Lang = 'pt' | 'en' | 'es';
export type Theme = 'dark' | 'light';
export type PackageId = 'pulso' | 'sinergia' | 'nexo';
export type ModuleId = 'none' | 'impulso' | 'convergencia' | 'horizonte';
export type DilemmaId = 'alinhamento' | 'custos' | 'crise' | 'soberania' | 'invisibilidade';
export type ShowcaseTabId = 'quantum' | 'google' | 'youtube' | 'vitrine';
export type PricingTabId = 'base' | 'vibepacks';

export interface DilemmaItem {
  id: DilemmaId;
  icon: 'compass' | 'trending' | 'shield' | 'lock' | 'megaphone';
  label: string;
  diagnosis: string;
  action: string;
  recommendedPkgId: PackageId;
  recommendedPkgName: string;
  recommendedDesc: string;
  tierDots: number;
}

export interface PillarCard {
  icon: 'mapPin' | 'youtube' | 'atom' | 'shieldCheck';
  title: string;
  description: string;
}

export interface ShowcaseTabContent {
  id: ShowcaseTabId;
  tabLabel: string;
  kicker: string;
  kickerColor: 'amber' | 'emerald' | 'red' | 'rose';
  title: string;
  metaText: string;
  showStars: boolean;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  ctaExternal: boolean;
  ctaScrollTo?: string;
  subUrl: string;
  cards: [
    { title: string; text: string },
    { title: string; text: string },
    { title: string; text: string }
  ];
}

export interface BasePackage {
  id: PackageId;
  tierLabel: string;
  name: string;
  shortDesc: string;
  subtitle: string;
  price: number;
  priceFormatted: string;
  cycleText: string;
  noTrapText: string;
  featured: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ModularAddon {
  id: ModuleId;
  name: string;
  description: string;
  price: number;
  priceLabel: string;
  vibeBadge: string;
  extraItems: string[];
}

export interface SimulatorDeliverable {
  googleUpdates: string;
  youtubeShorts: string;
  images: string;
  videos: string;
  socialPosts?: string;
  domainNote: string;
}

export interface FaqItem {
  question: string;
  paragraphs: string[];
  summaryTitle?: string;
  summaryPoints?: string[];
}

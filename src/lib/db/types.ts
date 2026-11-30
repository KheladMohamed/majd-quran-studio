export type MediaType = 'video' | 'sound' | 'wallpaper';

export interface MediaItem {
  id: string;
  type: MediaType;
  title: string;
  url: string;
  embedUrl?: string;
  description?: string;
  duration?: string;
  category?: string;
  isFeatured: boolean;
  reciter?: string;
  surah?: string;
  rawUrl?: string;
  coverImage?: string;
  extraData?: string;
  createdAt: string;
}

export interface IconItem {
  id: string;
  name: string;
  label: string;
  svgCode: string;
  category: string;
  createdAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'video' | 'audio' | 'reels' | 'khatma';
  type: string;
  desc: string;
  duration: string;
  tags: string[];
  mediaUrl?: string;
  coverImage?: string;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlights: string[];
  orderIndex: number;
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  currency: string;
  description: string;
  features: string[];
  limitations: string[];
  popular: boolean;
  cta: string;
  isCustom: boolean;
}

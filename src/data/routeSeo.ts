import type { PageId } from './types';

export const SITE_ORIGIN = 'https://sole-edit.vercel.app';

export interface RouteSeoMeta {
  page: PageId;
  title: string;
  description: string;
  mainKeyword: string;
  relatedKeywords: [string, string];
  keywords: string;
  path: string;
  ogType: 'website' | 'article';
  ogImagePath: string;
  ogImageAlt: string;
}

export const PAGE_SEO: Record<PageId, RouteSeoMeta> = {
  home: {
    page: 'home',
    title: "Women's Footwear Catalogue & Lookbook | THE SOLE EDIT",
    description:
      "Explore our women's footwear catalogue of 54 editorial women's shoes. Browse this contemporary footwear lookbook for heels, flats, boots, and fashion history.",
    mainKeyword: "women's footwear catalogue",
    relatedKeywords: ["editorial women's shoes", 'contemporary footwear lookbook'],
    keywords:
      "women's footwear catalogue, editorial women's shoes, contemporary footwear lookbook, THE SOLE EDIT",
    path: '/',
    ogType: 'website',
    ogImagePath: '/images/editorial/hero-redline-lookbook.webp',
    ogImageAlt:
      "THE SOLE EDIT women's footwear catalogue campaign showing black slingback heels with burgundy-red lacquered heels",
  },
  collections: {
    page: 'collections',
    title: 'Curated Footwear Collections: 7 Edits | THE SOLE EDIT',
    description:
      'Browse 7 curated footwear collections uniting office and wedding heels with minimalist shoe edits, weekend sneakers, and after-dark statement silhouettes.',
    mainKeyword: 'curated footwear collections',
    relatedKeywords: ['office and wedding heels', 'minimalist shoe edits'],
    keywords:
      'curated footwear collections, office and wedding heels, minimalist shoe edits, THE SOLE EDIT',
    path: '/collections',
    ogType: 'website',
    ogImagePath: '/images/heels/mirror-silver-stiletto-heels.webp',
    ogImageAlt: 'Reflective metallic silver evening heels in the After Dark curated footwear collection',
  },
  heels: {
    page: 'heels',
    title: "Women's Heels: 20 Stiletto & Block Styles | THE SOLE EDIT",
    description:
      "Discover 20 curated women's heels, from sharp stiletto heels to block and kitten heels. Browse silhouettes, heel profiles, materials, and INR reference prices.",
    mainKeyword: "women's heels",
    relatedKeywords: ['stiletto heels', 'block and kitten heels'],
    keywords: "women's heels, stiletto heels, block and kitten heels, THE SOLE EDIT",
    path: '/collections/heels',
    ogType: 'website',
    ogImagePath: '/images/heels/crimson-rhinestone-stilettos.webp',
    ogImageAlt: "Crimson patent leather stiletto heels featured in THE SOLE EDIT women's heels catalogue",
  },
  flats: {
    page: 'flats',
    title: "Women's Flats: Ballet, Mesh & Kolhapuri | THE SOLE EDIT",
    description:
      "Browse 12 women's flats crafted for poise, including lambskin ballet flats, sheer mesh styles, and Kolhapuri leather flats. Explore the full editorial edit.",
    mainKeyword: "women's flats",
    relatedKeywords: ['ballet flats', 'Kolhapuri leather flats'],
    keywords: "women's flats, ballet flats, Kolhapuri leather flats, THE SOLE EDIT",
    path: '/collections/flats',
    ogType: 'website',
    ogImagePath: '/images/flats/celeste-blush-ballet-flat.webp',
    ogImageAlt: "Dusty rose lambskin ballet flats featured in THE SOLE EDIT women's flats catalogue",
  },
  shoes: {
    page: 'shoes',
    title: "Women's Shoes: Sneakers, Loafers & Oxfords | THE SOLE EDIT",
    description:
      "Explore 14 women's shoes balancing tailoring and ease, from minimalist court sneakers to polished leather loafers and oxfords. View the curated catalogue now.",
    mainKeyword: "women's shoes",
    relatedKeywords: ['minimalist court sneakers', 'leather loafers'],
    keywords: "women's shoes, minimalist court sneakers, leather loafers, THE SOLE EDIT",
    path: '/collections/shoes',
    ogType: 'website',
    ogImagePath: '/images/sneakers/louisa-crisp-court-sneaker.webp',
    ogImageAlt: "Minimalist white leather court sneakers featured in THE SOLE EDIT women's shoes catalogue",
  },
  boots: {
    page: 'boots',
    title: "Women's Boots: Chelsea, Ankle & Knee-High | THE SOLE EDIT",
    description:
      "Shop-free lookbook of 8 seasonal women's boots, featuring Chelsea ankle boots, knee-high leather boots, Western suede, and combat silhouettes with fit notes.",
    mainKeyword: "women's boots",
    relatedKeywords: ['Chelsea ankle boots', 'knee-high leather boots'],
    keywords: "women's boots, Chelsea ankle boots, knee-high leather boots, THE SOLE EDIT",
    path: '/collections/boots',
    ogType: 'website',
    ogImagePath: '/images/boots/cognac-knee-high-boots.webp',
    ogImageAlt: "Burnished cognac knee-high leather boots featured in THE SOLE EDIT women's boots catalogue",
  },
  journal: {
    page: 'journal',
    title: 'History of High Heels: Origins to Runways | THE SOLE EDIT',
    description:
      "Trace the history of high heels from the origin of high heels in Persia to Louis XIV and the evolution of women's heels on modern runways. Read the essay.",
    mainKeyword: 'history of high heels',
    relatedKeywords: ['origin of high heels', "evolution of women's heels"],
    keywords:
      "history of high heels, origin of high heels, evolution of women's heels, THE SOLE EDIT",
    path: '/journal/history-of-high-heels',
    ogType: 'article',
    ogImagePath: '/assets/aistudio/journal_history_of_high_heels_d9423a94.jpeg',
    ogImageAlt:
      'Editorial collage illustrating the history of high heels from embroidered silk court shoes to modern stilettos',
  },
  about: {
    page: 'about',
    title: "Women's Shoe Size Guide & Care Tips | THE SOLE EDIT",
    description:
      "Find your fit with our women's shoe size guide (EU, UK, IND, US), practical footwear care tips for leather and suede, and our editorial footwear philosophy.",
    mainKeyword: "women's shoe size guide",
    relatedKeywords: ['footwear care tips', 'editorial footwear philosophy'],
    keywords:
      "women's shoe size guide, footwear care tips, editorial footwear philosophy, THE SOLE EDIT",
    path: '/about',
    ogType: 'website',
    ogImagePath: '/images/editorial/editorial-banner.webp',
    ogImageAlt:
      'Editorial photograph of strappy heels in a sunlit colonnade representing THE SOLE EDIT philosophy',
  },
};

export const ROUTE_SEO_LIST: RouteSeoMeta[] = Object.values(PAGE_SEO);

import { IMAGES } from './catalogue';
import type { PageId } from './types';

export interface PageSeoMeta {
  title: string;
  description: string;
  mainKeyword: string;
  relatedKeywords: [string, string];
  keywords: string;
  path: string;
  ogImage: string;
  ogImageAlt: string;
}

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    title: "Women's Footwear Catalogue & Lookbook | THE SOLE EDIT",
    description:
      "Explore our women's footwear catalogue of 54 editorial women's shoes. Browse this contemporary footwear lookbook for heels, flats, boots, and fashion history.",
    mainKeyword: "women's footwear catalogue",
    relatedKeywords: ["editorial women's shoes", 'contemporary footwear lookbook'],
    keywords:
      "women's footwear catalogue, editorial women's shoes, contemporary footwear lookbook, THE SOLE EDIT",
    path: '/',
    ogImage: IMAGES.heroRedline,
    ogImageAlt:
      "THE SOLE EDIT women's footwear catalogue campaign showing black slingback heels with burgundy-red lacquered heels",
  },
  heels: {
    title: "Women's Heels: 20 Stiletto & Block Styles | THE SOLE EDIT",
    description:
      "Discover 20 curated women's heels, from sharp stiletto heels to block and kitten heels. Browse silhouettes, heel profiles, materials, and INR reference prices.",
    mainKeyword: "women's heels",
    relatedKeywords: ['stiletto heels', 'block and kitten heels'],
    keywords: "women's heels, stiletto heels, block and kitten heels, THE SOLE EDIT",
    path: '/collections/heels',
    ogImage: IMAGES.heelStiletto,
    ogImageAlt: "Crimson patent leather stiletto heels featured in THE SOLE EDIT women's heels catalogue",
  },
  flats: {
    title: "Women's Flats: Ballet, Mesh & Kolhapuri | THE SOLE EDIT",
    description:
      "Browse 12 women's flats crafted for poise, including lambskin ballet flats, sheer mesh styles, and Kolhapuri leather flats. Explore the full editorial edit.",
    mainKeyword: "women's flats",
    relatedKeywords: ['ballet flats', 'Kolhapuri leather flats'],
    keywords: "women's flats, ballet flats, Kolhapuri leather flats, THE SOLE EDIT",
    path: '/collections/flats',
    ogImage: IMAGES.flatBalletRose,
    ogImageAlt: "Dusty rose lambskin ballet flats featured in THE SOLE EDIT women's flats catalogue",
  },
  shoes: {
    title: "Women's Shoes: Sneakers, Loafers & Oxfords | THE SOLE EDIT",
    description:
      "Explore 14 women's shoes balancing tailoring and ease, from minimalist court sneakers to polished leather loafers and oxfords. View the curated catalogue now.",
    mainKeyword: "women's shoes",
    relatedKeywords: ['minimalist court sneakers', 'leather loafers'],
    keywords: "women's shoes, minimalist court sneakers, leather loafers, THE SOLE EDIT",
    path: '/collections/shoes',
    ogImage: IMAGES.shoeSneakerWhite,
    ogImageAlt: "Minimalist white leather court sneakers featured in THE SOLE EDIT women's shoes catalogue",
  },
  boots: {
    title: "Women's Boots: Chelsea, Ankle & Knee-High | THE SOLE EDIT",
    description:
      "Shop-free lookbook of 8 seasonal women's boots, featuring Chelsea ankle boots, knee-high leather boots, Western suede, and combat silhouettes with fit notes.",
    mainKeyword: "women's boots",
    relatedKeywords: ['Chelsea ankle boots', 'knee-high leather boots'],
    keywords: "women's boots, Chelsea ankle boots, knee-high leather boots, THE SOLE EDIT",
    path: '/collections/boots',
    ogImage: IMAGES.bootKneehighCognac,
    ogImageAlt: "Burnished cognac knee-high leather boots featured in THE SOLE EDIT women's boots catalogue",
  },
  collections: {
    title: 'Curated Footwear Collections: 7 Edits | THE SOLE EDIT',
    description:
      'Browse 7 curated footwear collections uniting office and wedding heels with minimalist shoe edits, weekend sneakers, and after-dark statement silhouettes.',
    mainKeyword: 'curated footwear collections',
    relatedKeywords: ['office and wedding heels', 'minimalist shoe edits'],
    keywords:
      'curated footwear collections, office and wedding heels, minimalist shoe edits, THE SOLE EDIT',
    path: '/collections',
    ogImage: IMAGES.heelMetallicSilver,
    ogImageAlt: 'Reflective metallic silver evening heels in the After Dark curated footwear collection',
  },
  journal: {
    title: 'History of High Heels: Origins to Runways | THE SOLE EDIT',
    description:
      "Trace the history of high heels from the origin of high heels in Persia to Louis XIV and the evolution of women's heels on modern runways. Read the essay.",
    mainKeyword: 'history of high heels',
    relatedKeywords: ['origin of high heels', "evolution of women's heels"],
    keywords:
      "history of high heels, origin of high heels, evolution of women's heels, THE SOLE EDIT",
    path: '/journal/history-of-high-heels',
    ogImage: IMAGES.blogIntroCollage,
    ogImageAlt:
      'Editorial collage illustrating the history of high heels from embroidered silk court shoes to modern stilettos',
  },
  about: {
    title: "Women's Shoe Size Guide & Care Tips | THE SOLE EDIT",
    description:
      "Find your fit with our women's shoe size guide (EU, UK, IND, US), practical footwear care tips for leather and suede, and our editorial footwear philosophy.",
    mainKeyword: "women's shoe size guide",
    relatedKeywords: ['footwear care tips', 'editorial footwear philosophy'],
    keywords:
      "women's shoe size guide, footwear care tips, editorial footwear philosophy, THE SOLE EDIT",
    path: '/about',
    ogImage: IMAGES.editorialBanner,
    ogImageAlt:
      'Editorial photograph of strappy heels in a sunlit colonnade representing THE SOLE EDIT philosophy',
  },
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel: string;
  linkPage: PageId;
  linkCategory?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-editorial',
    question: 'What makes THE SOLE EDIT different from a regular shoe store?',
    answer:
      "THE SOLE EDIT is a magazine-style editorial women's footwear catalogue without carts, pop-ups, or checkout clutter. It archives 54 curated silhouettes across Heels, Flats, Shoes, and Boots with material notes, heel profiles, and sample INR pricing for wardrobe inspiration.",
    linkLabel: 'Read our editorial footwear philosophy',
    linkPage: 'about',
  },
  {
    id: 'faq-categories',
    question: "What types of women's footwear are included in the catalogue?",
    answer:
      'The catalogue covers 20 heel silhouettes (stilettos, block heels, kitten heels, platforms, wedges, slingbacks, Mary Janes, and sculptural styles), 12 flats (ballet, mesh, slides, and Kolhapuri), 14 shoes (sneakers, loafers, oxfords, and velvet Mary Janes), and 8 boots (ankle, Chelsea, knee-high, Western, combat, platform, and sock boots).',
    linkLabel: "Explore the women's heels catalogue",
    linkPage: 'heels',
  },
  {
    id: 'faq-choosing-heels',
    question: 'How do I choose the right heel height and silhouette for my outfit?',
    answer:
      'For everyday office wear and long hours on your feet, choose 45mm kitten heels, 55mm block heels, or tailored loafers. For formal evenings, weddings, or red-carpet looks, 85mm to 110mm stilettos, embellished pumps, and metallic strappy sandals create an elongated silhouette.',
    linkLabel: 'Browse curated footwear collections',
    linkPage: 'collections',
  },
  {
    id: 'faq-sizing',
    question: 'How should I find my size in pointed-toe heels and flats?',
    answer:
      'Use the EU / UK / IND size conversion table on our About & Care page (EU 36–41, foot length 22.8–26.0 cm). For narrow slingbacks and pointed-toe stilettos, we recommend sizing up half a size if you are between measurements.',
    linkLabel: "View the women's shoe size guide",
    linkPage: 'about',
  },
  {
    id: 'faq-history',
    question: 'Were high heels originally designed for women?',
    answer:
      "No. The earliest well-documented high heels were worn by 10th-century Persian cavalry riders to keep their feet secure in stirrups. By the 17th century, European aristocrats and King Louis XIV popularized elevated heels as a symbol of status before they became an icon of women's fashion.",
    linkLabel: 'Read the history of high heels essay',
    linkPage: 'journal',
  },
  {
    id: 'faq-care',
    question: 'How do I care for leather, suede, satin, and mesh footwear?',
    answer:
      'Wipe smooth and patent leather with a soft dry cloth and store with cedar shoe trees. Brush suede and velvet gently in one direction with a crepe brush, spot-clean woven mesh and satin with a damp microfibre cloth, and replace worn stiletto heel tips early.',
    linkLabel: 'See full footwear care tips',
    linkPage: 'about',
  },
];

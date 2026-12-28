export { PAGE_SEO, ROUTE_SEO_LIST, SITE_ORIGIN, type RouteSeoMeta as PageSeoMeta } from './routeSeo';
import type { PageId } from './types';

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

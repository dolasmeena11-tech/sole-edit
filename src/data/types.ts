export type PageId =
  | 'home'
  | 'heels'
  | 'flats'
  | 'shoes'
  | 'boots'
  | 'collections'
  | 'journal'
  | 'about';

export type CataloguePageId = 'heels' | 'flats' | 'shoes' | 'boots';

export type BadgeLabel = 'BESTSELLER' | "EDITOR'S PICK" | 'NEW ARRIVAL';

export interface RouteState {
  page: PageId;
  category?: string;
  query?: string;
  anchor?: string;
}

export interface ProductItem {
  id: string;
  catalogue: CataloguePageId;
  category: string;
  badge: BadgeLabel;
  name: string;
  price: number;
  priceDisplay: string;
  profileLabel: 'Heel Profile' | 'Sole Profile' | 'Shaft & Heel';
  height: string;
  material: string;
  description: string;
  image: string;
}

export interface HomeHeelCard {
  id: string;
  category: string;
  filterCategory: string;
  name: string;
  priceDisplay: string;
  image: string;
  alt: string;
}

export interface LookbookItem {
  id: string;
  labelLine1: string;
  labelLine2: string;
  mainImage: string;
  mainAlt: string;
  closeupImage: string;
  closeupAlt: string;
  reverseOnDesktop?: boolean;
  targetPage: PageId;
  targetCategory?: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  subtitle: string;
  badge: BadgeLabel;
  description: string;
  image: string;
  alt: string;
  targetPage: CataloguePageId;
}

export interface JournalHeelTypeCard {
  title: string;
  description: string;
  image: string;
  filterCategory: string;
}

export interface RelatedStoryCard {
  kicker: string;
  title: string;
  description: string;
  cta: string;
  targetPage: PageId;
  targetCategory?: string;
}

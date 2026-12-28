/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import {
  BOOTS_CATEGORIES,
  BOOTS_PRODUCTS,
  FLATS_CATEGORIES,
  FLATS_PRODUCTS,
  HEELS_CATEGORIES,
  HEELS_PRODUCTS,
  SHOES_CATEGORIES,
  SHOES_PRODUCTS,
} from './data/catalogue';
import type { CataloguePageId, ProductItem, RouteState } from './data/types';
import { AboutPage } from './pages/AboutPage';
import { CataloguePage } from './pages/CataloguePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { buildPath, parseLocation } from './utils/routes';
import { applyDocumentSeo } from './utils/seo';

const CATALOGUE_CONFIG: Record<
  CataloguePageId,
  {
    kicker: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    tabsAriaLabel: string;
    allLabel: string;
    resetLabel: string;
    emptyHint: string;
    showCategoryCountHeader?: boolean;
    inlineTabsWithCount?: boolean;
    categories: readonly string[];
    products: ProductItem[];
  }
> = {
  heels: {
    kicker: 'Signature Category',
    title: "The Women's Heels Edit",
    description:
      "Twenty architectural women's heels crafted for poise, movement, and evening drama—from razor-sharp stiletto heels to poised block and kitten heels.",
    searchPlaceholder: 'Search stilettos, slingbacks, bow...',
    searchAriaLabel: "Search women's heels catalogue",
    tabsAriaLabel: 'Heel silhouette categories',
    allLabel: 'All Heels',
    resetLabel: 'Show All Heels',
    emptyHint: 'Try clearing your search term or exploring another heel silhouette.',
    showCategoryCountHeader: true,
    categories: HEELS_CATEGORIES,
    products: HEELS_PRODUCTS,
  },
  flats: {
    kicker: 'Effortless Silhouettes',
    title: "The Women's Flats Edit",
    description:
      "Twelve refined women's flats rendered in muted editorial neutrals—from glove-soft lambskin ballet flats and sheer woven mesh to Kolhapuri leather flats.",
    searchPlaceholder: 'Search ballet, slides, Kolhapuri...',
    searchAriaLabel: "Search women's flats catalogue",
    tabsAriaLabel: 'Flat silhouette categories',
    allLabel: 'All Flats',
    resetLabel: 'Show All Flats',
    emptyHint: 'Try clearing your search term or browsing another flat silhouette.',
    categories: FLATS_CATEGORIES,
    products: FLATS_PRODUCTS,
  },
  shoes: {
    kicker: 'Tailored & Contemporary',
    title: "The Women's Shoes Edit",
    description:
      "Fourteen tailored and contemporary women's shoes pairing minimalist court sneakers with polished leather loafers, wingtip oxfords, and velvet Mary Janes.",
    searchPlaceholder: 'Search sneakers, loafers, Mary Janes...',
    searchAriaLabel: "Search women's shoes catalogue",
    tabsAriaLabel: 'Shoe silhouette categories',
    allLabel: 'All Shoes',
    resetLabel: 'Show All Shoes',
    emptyHint: 'Try clearing your search term or exploring another shoe silhouette.',
    categories: SHOES_CATEGORIES,
    products: SHOES_PRODUCTS,
  },
  boots: {
    kicker: 'Seasonal Architecture',
    title: "The Women's Boots Edit",
    description:
      "Eight seasonal women's boots crafted in calfskin, suede, and stretch knit—spanning polished Chelsea ankle boots, knee-high leather boots, and combat silhouettes.",
    searchPlaceholder: 'Search ankle, Chelsea, knee-high...',
    searchAriaLabel: "Search women's boots catalogue",
    tabsAriaLabel: 'Boot silhouette categories',
    allLabel: 'All Boots',
    resetLabel: 'Show All Boots',
    emptyHint: 'Try clearing your search term or exploring another boot silhouette.',
    inlineTabsWithCount: true,
    categories: BOOTS_CATEGORIES,
    products: BOOTS_PRODUCTS,
  },
};

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseLocation(window.location.pathname, window.location.search, window.location.hash)
  );
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const catalogueSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const syncFromLocation = () => {
      setRoute(
        parseLocation(window.location.pathname, window.location.search, window.location.hash)
      );
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    applyDocumentSeo(route.page);
  }, [route.page]);

  useEffect(() => {
    if (route.anchor) {
      const targetId = route.anchor;
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);

  const handleNavigate = useCallback((next: RouteState) => {
    const nextUrl = buildPath(next);
    setSelectedProduct(null);
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl === nextUrl) {
      setRoute(next);
      if (next.anchor) {
        const el = document.getElementById(next.anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.history.pushState({}, '', nextUrl);
    setRoute(next);
  }, []);

  const handleFocusCatalogueSearch = useCallback(() => {
    if (catalogueSearchRef.current) {
      catalogueSearchRef.current.focus();
      catalogueSearchRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const activeCatalogue =
    route.page === 'heels' ||
    route.page === 'flats' ||
    route.page === 'shoes' ||
    route.page === 'boots'
      ? CATALOGUE_CONFIG[route.page]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        currentPage={route.page}
        onNavigate={handleNavigate}
        onSelectProduct={setSelectedProduct}
        onFocusCatalogueSearch={activeCatalogue ? handleFocusCatalogueSearch : undefined}
      />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}

        {activeCatalogue && (
          <CataloguePage
            pageId={route.page as CataloguePageId}
            kicker={activeCatalogue.kicker}
            title={activeCatalogue.title}
            description={activeCatalogue.description}
            searchPlaceholder={activeCatalogue.searchPlaceholder}
            searchAriaLabel={activeCatalogue.searchAriaLabel}
            tabsAriaLabel={activeCatalogue.tabsAriaLabel}
            allLabel={activeCatalogue.allLabel}
            resetLabel={activeCatalogue.resetLabel}
            emptyHint={activeCatalogue.emptyHint}
            showCategoryCountHeader={activeCatalogue.showCategoryCountHeader}
            inlineTabsWithCount={activeCatalogue.inlineTabsWithCount}
            categories={activeCatalogue.categories}
            products={activeCatalogue.products}
            initialCategory={route.category}
            initialQuery={route.query}
            searchInputRef={catalogueSearchRef}
            onSelectProduct={setSelectedProduct}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'collections' && <CollectionsPage onNavigate={handleNavigate} />}

        {route.page === 'journal' && <JournalPage onNavigate={handleNavigate} />}

        {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer currentPage={route.page} onNavigate={handleNavigate} />

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

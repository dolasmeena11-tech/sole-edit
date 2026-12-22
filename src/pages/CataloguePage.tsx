import { useEffect, useMemo, useState, type RefObject } from 'react';
import { ArrowRight, Search, SearchX } from 'lucide-react';
import type { CataloguePageId, ProductItem, RouteState } from '../data/types';
import { buildPath } from '../utils/routes';
import { EditorialImage } from '../components/EditorialImage';

const CATALOGUE_AEO: Record<
  CataloguePageId,
  { question: string; answer: string; primaryLinkLabel: string }
> = {
  heels: {
    question: "How can you choose between stiletto, block, and kitten heels?",
    answer:
      "Choose 45mm kitten heels or 55mm block heels for steady office wear and long hours standing. Opt for 85mm to 110mm stiletto heels, platforms, or sculptural silhouettes for formal evenings, weddings, and statement dressing.",
    primaryLinkLabel: 'Discover the history of high heels',
  },
  flats: {
    question: "What makes ballet flats and Kolhapuri leather flats versatile?",
    answer:
      "Lambskin ballet flats and sheer mesh silhouettes bring quiet poise to tailored trousers and midi dresses, while hand-braided Kolhapuri leather flats transition effortlessly from warm-weather resort looks to festive ethnic attire.",
    primaryLinkLabel: 'Discover the history of high heels',
  },
  shoes: {
    question: "When should you wear minimalist court sneakers versus leather loafers?",
    answer:
      "Minimalist court sneakers suit relaxed tailoring, weekend denim, and travel days where cushioned ease comes first. Polished leather loafers, horsebit styles, and oxfords anchor structured suiting, office separates, and crisp shirting.",
    primaryLinkLabel: 'Discover the history of high heels',
  },
  boots: {
    question: "How do Chelsea ankle boots compare to knee-high leather boots?",
    answer:
      "Chelsea ankle boots end just above the ankle with elastic side panels for easy everyday pairing with straight-leg denim and midi skirts. Knee-high leather boots elongate the silhouette under wool coats, knit dresses, and tailored culottes.",
    primaryLinkLabel: 'Discover the history of high heels',
  },
};

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface CataloguePageProps {
  pageId: CataloguePageId;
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
  initialCategory?: string;
  initialQuery?: string;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (route: RouteState) => void;
}

export function CataloguePage({
  pageId,
  kicker,
  title,
  description,
  searchPlaceholder,
  searchAriaLabel,
  tabsAriaLabel,
  allLabel,
  resetLabel,
  emptyHint,
  showCategoryCountHeader = false,
  inlineTabsWithCount = false,
  categories,
  products,
  initialCategory,
  initialQuery,
  searchInputRef,
  onSelectProduct,
  onNavigate,
}: CataloguePageProps) {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory || 'all');
  const [query, setQuery] = useState<string>(initialQuery || '');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    if (initialCategory && categories.includes(initialCategory)) {
      setActiveCategory(initialCategory);
    } else {
      setActiveCategory('all');
    }
  }, [pageId, initialCategory, categories]);

  useEffect(() => {
    setQuery(initialQuery || '');
  }, [pageId, initialQuery]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [products, activeCategory, query, sortBy]);

  const countText = `${filteredProducts.length} ${
    filteredProducts.length === 1 ? 'silhouette' : 'silhouettes'
  }`;

  const handleReset = () => {
    setQuery('');
    setActiveCategory('all');
    setSortBy('featured');
  };

  return (
    <>
      {/* Editorial Catalogue Header */}
      <section className="bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col md:flex-row md:items-end justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              {kicker}
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {description}
            </p>
          </div>

          {/* Live Search Interface */}
          <div className="w-full md:w-96">
            <form
              onSubmit={(e) => e.preventDefault()}
              role="search"
              className="flex items-center bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-gutter-md py-gutter-sm focus-within:border-light-primary transition-colors duration-state-change"
            >
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={searchAriaLabel}
                placeholder={searchPlaceholder}
                className="w-full bg-transparent border-0 focus:outline-none font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="text-light-on-surface-variant hover:text-light-primary p-gutter-xs cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs & Product Grid */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <div className="mb-gutter-xl">
          {inlineTabsWithCount ? (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div
                role="tablist"
                aria-label={tabsAriaLabel}
                className="flex flex-wrap items-center gap-gutter-sm"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeCategory === 'all'}
                  onClick={() => setActiveCategory('all')}
                  className={`px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary'
                  }`}
                >
                  <span className="font-label text-label-md uppercase">{allLabel}</span>
                </button>
                {categories.map((cat) => {
                  const selected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary'
                      }`}
                    >
                      <span className="font-label text-label-md uppercase">{cat}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-gutter-md shrink-0">
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                  {countText}
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label={`Sort ${pageId}`}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A–Z</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                {showCategoryCountHeader ? (
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    Filter by Silhouette ({categories.length} Categories)
                  </span>
                ) : (
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                    {countText}
                  </span>
                )}
                <div className="flex items-center gap-gutter-md shrink-0">
                  {showCategoryCountHeader && (
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {countText}
                    </span>
                  )}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label={`Sort ${pageId}`}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A–Z</option>
                  </select>
                </div>
              </div>

              <div
                role="tablist"
                aria-label={tabsAriaLabel}
                className="flex flex-wrap items-center gap-gutter-xs"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeCategory === 'all'}
                  onClick={() => setActiveCategory('all')}
                  className={`px-gutter-md py-gutter-xs rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary'
                  }`}
                >
                  <span className="font-label text-label-sm uppercase">{allLabel}</span>
                </button>
                {categories.map((cat) => {
                  const selected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-gutter-md py-gutter-xs rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary'
                      }`}
                    >
                      <span className="font-label text-label-sm uppercase">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProduct(product);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${product.name}`}
                className="group cursor-pointer h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change"
              >
                <div className="aspect-[3/4] w-full bg-light-surface-container overflow-hidden relative">
                  <EditorialImage
                    src={product.image}
                    alt={`${product.name} — ${product.material}, ${product.height} (${product.category})`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-gutter-sm left-gutter-sm px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm uppercase tracking-wider ${
                      product.badge === "EDITOR'S PICK"
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-primary text-light-on-primary'
                    }`}
                  >
                    {product.badge}
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <header className="flex items-baseline justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {product.category}
                    </span>
                    <span className="font-body text-label-md text-light-on-surface tabular-nums shrink-0">
                      {product.priceDisplay}
                    </span>
                  </header>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {product.name}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-section text-center flex flex-col items-center gap-gutter-md border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-gutter-xl">
            <SearchX className="w-12 h-12 text-light-on-surface-variant" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              No matching silhouettes found
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              {emptyHint}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-on-primary-container transition-colors cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">{resetLabel}</span>
            </button>
          </div>
        )}
      </section>

      {/* Editorial AEO Note & Related Reading Links */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              Editorial Fit &amp; Style Note
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
              {CATALOGUE_AEO[pageId].question}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {CATALOGUE_AEO[pageId].answer}
            </p>
          </div>

          <nav
            aria-label="Related journal and catalogue guides"
            className="lg:col-span-5 flex flex-col gap-gutter-sm border-t lg:border-t-0 lg:border-l border-light-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl"
          >
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              Continue Reading
            </span>
            <a
              href={buildPath({ page: 'journal' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'journal' });
              }}
              className="inline-flex items-center justify-between gap-gutter-sm font-label text-label-md uppercase text-light-primary hover:underline tracking-wider py-gutter-xs"
            >
              <span>{CATALOGUE_AEO[pageId].primaryLinkLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={buildPath({ page: 'collections' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'collections' });
              }}
              className="inline-flex items-center justify-between gap-gutter-sm font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline tracking-wider py-gutter-xs"
            >
              <span>Browse curated footwear collections</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={buildPath({ page: 'about' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'about' });
              }}
              className="inline-flex items-center justify-between gap-gutter-sm font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline tracking-wider py-gutter-xs"
            >
              <span>View the women&apos;s shoe size guide &amp; care tips</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </section>
    </>
  );
}

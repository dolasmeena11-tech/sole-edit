import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/catalogue';
import type { CataloguePageId, PageId, ProductItem, RouteState } from '../data/types';
import { buildPath } from '../utils/routes';
import { EditorialImage } from './EditorialImage';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (route: RouteState) => void;
  onSelectProduct: (product: ProductItem) => void;
  onFocusCatalogueSearch?: () => void;
}

const INNER_NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'heels', label: 'Heels' },
  { id: 'flats', label: 'Flats' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'boots', label: 'Boots' },
  { id: 'collections', label: 'Collections' },
  { id: 'journal', label: 'Journal' },
  { id: 'about', label: 'About' },
];

export function Header({
  currentPage,
  onNavigate,
  onSelectProduct,
  onFocusCatalogueSearch,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isHome = currentPage === 'home';
  const isCatalogue =
    currentPage === 'heels' ||
    currentPage === 'flats' ||
    currentPage === 'shoes' ||
    currentPage === 'boots';

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchToggle = () => {
    if (isCatalogue && onFocusCatalogueSearch) {
      onFocusCatalogueSearch();
      return;
    }
    setSearchOpen((prev) => !prev);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    const targetCatalogue: CataloguePageId =
      searchResults.length > 0 ? searchResults[0].catalogue : 'heels';
    setSearchOpen(false);
    onNavigate({ page: targetCatalogue, query: q || undefined });
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      {isHome ? (
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md grid grid-cols-3 items-center gap-gutter-md">
          {/* Left Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-gutter-lg"
          >
            <a
              href={buildPath({ page: 'heels' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'heels' });
              }}
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
            >
              Shop
            </a>
            <a
              href={buildPath({ page: 'home', anchor: 'heel-edit' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home', anchor: 'heel-edit' });
              }}
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
            >
              New Arrivals
            </a>
            <a
              href={buildPath({ page: 'collections' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'collections' });
              }}
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
            >
              Collections
            </a>
            <a
              href={buildPath({ page: 'journal' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'journal' });
              }}
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
            >
              Journal
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Centered Serif Logo */}
          <a
            href={buildPath({ page: 'home' })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            className="flex flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="font-display text-headline-sm md:text-headline-md text-light-primary tracking-widest uppercase whitespace-nowrap shrink-0">
              THE SOLE EDIT
            </span>
          </a>

          {/* Right Navigation & Search */}
          <div className="flex items-center justify-end gap-gutter-lg">
            <button
              type="button"
              aria-label="Open catalogue search"
              onClick={handleSearchToggle}
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change tracking-widest inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="hidden sm:inline">Search</span>
              <Search className="w-4 h-4 sm:hidden" aria-hidden="true" />
            </button>
            <a
              href={buildPath({ page: 'about' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'about' });
              }}
              className="hidden lg:inline font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change tracking-widest whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </a>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          {/* Brand Logo */}
          <a
            href={buildPath({ page: 'home' })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            className="flex flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary shrink-0 cursor-pointer"
          >
            <span className="font-headline text-headline-sm text-light-on-surface tracking-widest uppercase whitespace-nowrap">
              THE SOLE EDIT
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tracking-widest uppercase whitespace-nowrap">
              Every Step Has a Style
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-gutter-lg"
          >
            {INNER_NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={buildPath({ page: item.id })}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: item.id });
                  }}
                  className={`font-label text-label-md uppercase transition-colors duration-state-change pb-gutter-xs whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-light-primary border-b-2 border-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Header Actions: Search & Mobile Menu */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              aria-label={isCatalogue ? 'Focus catalogue search' : 'Open catalogue search'}
              onClick={handleSearchToggle}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* Expandable Global Search Bar */}
      {searchOpen && (
        <div className="border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-3xl mx-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className={`flex items-center bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm focus-within:border-light-primary ${
                isHome ? '' : 'rounded-full'
              }`}
            >
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search footwear catalogue"
                placeholder="Search stilettos, kitten heels, slingbacks, loafers, boots..."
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

            {searchQuery.trim() && (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-outline-variant/60">
                {searchResults.length > 0 ? (
                  searchResults.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        onSelectProduct(product);
                      }}
                      className="w-full flex items-center gap-gutter-md p-gutter-sm text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-16 shrink-0 overflow-hidden bg-light-surface-container">
                        <EditorialImage
                          src={product.image}
                          alt={`${product.name} — ${product.material} ${product.category}`}
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-title text-title-md text-light-on-surface truncate">
                          {product.name}
                        </p>
                        <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                          {product.category}
                        </p>
                      </div>
                      <span className="font-body text-label-md text-light-primary tabular-nums shrink-0">
                        {product.priceDisplay}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="p-gutter-md font-body text-body-sm text-light-on-surface-variant">
                    No matching silhouettes found for &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {INNER_NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            const label = isHome && item.id === 'heels' ? 'Shop · Heels' : item.label;
            return (
                <a
                  key={item.id}
                  href={buildPath({ page: item.id })}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate({ page: item.id });
                  }}
                  className={`text-left font-label text-label-md uppercase py-gutter-xs cursor-pointer ${
                    active ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {label}
                </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

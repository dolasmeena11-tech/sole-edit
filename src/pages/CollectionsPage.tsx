import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS_DATA } from '../data/catalogue';
import type { RouteState } from '../data/types';
import { buildPath } from '../utils/routes';
import { EditorialImage } from '../components/EditorialImage';

interface CollectionsPageProps {
  onNavigate: (route: RouteState) => void;
}

export function CollectionsPage({ onNavigate }: CollectionsPageProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleCollections =
    activeFilter === 'all'
      ? COLLECTIONS_DATA
      : COLLECTIONS_DATA.filter((col) => col.name === activeFilter);

  const countText = `${visibleCollections.length} ${
    visibleCollections.length === 1 ? 'curated edit' : 'curated edits'
  }`;

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
            Seasonal Curation
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Curated Footwear Collections
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Seven thematic edits pairing office and wedding heels with minimalist shoe edits,
            weekend sneakers, and after-dark silhouettes for every calendar invitation.
          </p>
        </div>
      </section>

      {/* Collection Filter Tabs & Curated Grid */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <div className="mb-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div
              role="tablist"
              aria-label="Curated collections"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
                className={`px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary'
                }`}
              >
                <span className="font-label text-label-md uppercase">All Edits</span>
              </button>
              {COLLECTIONS_DATA.map((col) => {
                const selected = activeFilter === col.name;
                return (
                  <button
                    key={col.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(col.name)}
                    className={`px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary'
                    }`}
                  >
                    <span className="font-label text-label-md uppercase">{col.name}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
              {countText}
            </span>
          </div>
        </div>

        {/* Editorial Collection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {visibleCollections.map((collection) => {
            const originalIndex = COLLECTIONS_DATA.findIndex((c) => c.id === collection.id);
            const usePrimaryBadge = originalIndex % 2 === 0;
            return (
              <article
                key={collection.id}
                className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary transition-colors duration-state-change"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-light-surface-container">
                  <EditorialImage
                    src={collection.image}
                    alt={collection.alt}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-gutter-sm left-gutter-sm px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm uppercase tracking-wider ${
                      usePrimaryBadge
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-secondary text-light-on-secondary'
                    }`}
                  >
                    {collection.badge}
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                      {collection.subtitle}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      {collection.name}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {collection.description}
                    </p>
                  </div>
                  <a
                    href={buildPath({ page: collection.targetPage })}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: collection.targetPage });
                    }}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-light-primary hover:underline pt-gutter-sm self-start cursor-pointer"
                  >
                    <span>
                      Explore Edit<span className="sr-only">: {collection.name}</span>
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Journal Cross-Links */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              From The Fashion Journal
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Discover the History Behind Every Silhouette
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <a
              href={buildPath({ page: 'journal' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'journal' });
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-light-primary hover:underline tracking-wider"
            >
              <span>Discover the history of high heels</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={buildPath({ page: 'about' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'about' });
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline tracking-wider"
            >
              <span>Women&apos;s shoe size guide &amp; care tips</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

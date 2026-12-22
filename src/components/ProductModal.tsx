import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProductItem } from '../data/types';
import { EditorialImage } from './EditorialImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-on-primary-container/60 flex items-center justify-center p-gutter-lg"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden relative max-h-[90vh]">
        <button
          type="button"
          aria-label="Close silhouette details"
          onClick={onClose}
          className="absolute top-gutter-md right-gutter-md z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="aspect-[3/4] w-full bg-light-surface-container overflow-hidden">
          <EditorialImage
            src={product.image}
            alt={`${product.name} — ${product.material}, ${product.height} (${product.category})`}
            loading="eager"
            sizes="(max-width: 768px) 100vw, 384px"
          />
        </div>

        <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg overflow-y-auto">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center flex-wrap gap-gutter-sm pr-10">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                {product.category}
              </span>
              <span className="bg-light-secondary text-light-on-secondary px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm uppercase">
                {product.badge}
              </span>
            </div>
            <h2
              id="modal-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
            >
              {product.name}
            </h2>
            <span className="font-body text-title-md text-light-primary tabular-nums">
              {product.priceDisplay}
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-gutter-sm border-t border-light-outline-variant">
              {product.description}
            </p>
            <div className="pt-gutter-sm flex flex-col gap-gutter-xs">
              <div className="flex justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
                  {product.profileLabel}
                </span>
                <span className="font-body text-body-sm text-light-on-surface text-right">
                  {product.height}
                </span>
              </div>
              <div className="flex justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
                  Craftsmanship
                </span>
                <span className="font-body text-body-sm text-light-on-surface text-right">
                  {product.material}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Editorial Catalogue Reference — Available for seasonal styling inspiration.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

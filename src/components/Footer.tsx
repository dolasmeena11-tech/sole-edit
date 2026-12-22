import { Bookmark, Camera, PlayCircle } from 'lucide-react';
import type { PageId, RouteState } from '../data/types';
import { buildPath } from '../utils/routes';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (route: RouteState) => void;
}

const FOOTER_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'heels', label: 'Heels' },
  { id: 'flats', label: 'Flats' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'boots', label: 'Boots' },
  { id: 'collections', label: 'Collections' },
  { id: 'journal', label: 'Journal' },
  { id: 'about', label: 'About' },
];

export function Footer({ currentPage, onNavigate }: FooterProps) {
  const isHome = currentPage === 'home';

  return (
    <footer
      className={`border-t border-light-outline-variant ${
        isHome ? 'bg-deep-wine text-pure-white' : 'bg-light-primary text-light-on-primary'
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-display text-headline-md tracking-widest uppercase">
            THE SOLE EDIT
          </span>
          <p
            className={`font-body text-body-md max-w-sm ${
              isHome ? 'text-soft-beige' : 'text-light-secondary'
            }`}
          >
            {isHome
              ? "Every Step Has a Style. An editorial women's footwear fashion catalogue celebrating silhouette, craft, and contemporary luxury."
              : "Every Step Has a Style. An editorial women's footwear fashion catalogue celebrating craft, comfort, and personal expression."}
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span
            className={`font-label text-label-sm uppercase tracking-widest ${
              isHome ? 'text-soft-beige' : 'text-light-secondary'
            }`}
          >
            Navigation
          </span>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={buildPath({ page: link.id })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: link.id });
                }}
                className={`text-left font-body text-body-md hover:underline cursor-pointer ${
                  isHome ? 'text-pure-white' : 'text-light-surface'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildPath({ page: 'home', anchor: 'faq' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home', anchor: 'faq' });
              }}
              className={`text-left font-body text-body-md hover:underline cursor-pointer ${
                isHome ? 'text-pure-white' : 'text-light-surface'
              }`}
            >
              FAQ &amp; Q&amp;A
            </a>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span
            className={`font-label text-label-sm uppercase tracking-widest ${
              isHome ? 'text-soft-beige' : 'text-light-secondary'
            }`}
          >
            Follow Editorial
          </span>
          <div className="flex items-center gap-gutter-md">
            <a
              href={buildPath({ page: 'home' })}
              aria-label="Instagram showcase on THE SOLE EDIT home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }}
              className="w-10 h-10 rounded-full border border-soft-beige/40 flex items-center justify-center text-pure-white hover:bg-soft-beige hover:text-charcoal transition-colors duration-state-change cursor-pointer"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">THE SOLE EDIT Instagram Showcase</span>
            </a>
            <a
              href={buildPath({ page: 'collections' })}
              aria-label="Lookbook Archive collections"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'collections' });
              }}
              className="w-10 h-10 rounded-full border border-soft-beige/40 flex items-center justify-center text-pure-white hover:bg-soft-beige hover:text-charcoal transition-colors duration-state-change cursor-pointer"
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">Lookbook Archive Curated Collections</span>
            </a>
            <a
              href={buildPath({ page: 'journal' })}
              aria-label="Editorial Film and Fashion Journal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'journal' });
              }}
              className="w-10 h-10 rounded-full border border-soft-beige/40 flex items-center justify-center text-pure-white hover:bg-soft-beige hover:text-charcoal transition-colors duration-state-change cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">History of High Heels Editorial Journal</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-soft-beige/20">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span
            className={`font-body text-body-sm ${
              isHome ? 'text-soft-beige' : 'text-light-secondary'
            }`}
          >
            © 2026 THE SOLE EDIT. Fashion Catalogue &amp; Editorial Showcase.
          </span>
          <span
            className={`font-body text-body-sm ${
              isHome ? 'text-soft-beige' : 'text-light-secondary'
            }`}
          >
            Sample pricing shown in INR
          </span>
        </div>
      </div>
    </footer>
  );
}

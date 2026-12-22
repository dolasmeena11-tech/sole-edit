import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/seo';
import type { RouteState } from '../data/types';
import { buildPath } from '../utils/routes';

interface FaqSectionProps {
  onNavigate: (route: RouteState) => void;
}

export function FaqSection({ onNavigate }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-light-outline-variant bg-light-surface-container-low py-section lg:py-16 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              Editorial Q&amp;A
            </span>
            <h2
              id="faq-heading"
              className="font-display text-display-md-mobile md:text-display-md text-light-primary uppercase tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
            Quick answers on silhouettes, sizing, material care, and footwear history.
          </p>
        </div>

        <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant bg-light-surface-container-lowest">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="px-gutter-lg py-gutter-md md:px-gutter-xl">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full flex items-center justify-between gap-gutter-md text-left py-gutter-xs hover:text-light-primary transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span className="text-light-primary shrink-0" aria-hidden="true">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="pt-gutter-sm pb-gutter-xs flex flex-col gap-gutter-sm max-w-prose"
                  >
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                    <a
                      href={buildPath({ page: item.linkPage, category: item.linkCategory })}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ page: item.linkPage, category: item.linkCategory });
                      }}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-light-primary tracking-widest hover:underline self-start"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

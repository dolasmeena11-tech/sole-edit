import { ArrowRight, BookOpen, Compass, Layers } from 'lucide-react';
import { IMAGES } from '../data/catalogue';
import type { RouteState } from '../data/types';
import { buildPath } from '../utils/routes';
import { EditorialImage } from '../components/EditorialImage';

interface AboutPageProps {
  onNavigate: (route: RouteState) => void;
}

const SIZE_ROWS = [
  { eu: '36', ukInd: '3', us: '5.5', cm: '22.8' },
  { eu: '37', ukInd: '4', us: '6.5', cm: '23.5' },
  { eu: '38', ukInd: '5', us: '7.5', cm: '24.1' },
  { eu: '39', ukInd: '6', us: '8.5', cm: '24.8' },
  { eu: '40', ukInd: '7', us: '9.5', cm: '25.4' },
  { eu: '41', ukInd: '8', us: '10.5', cm: '26.0' },
] as const;

const CARE_NOTES = [
  {
    title: 'Smooth & Patent Leather',
    description:
      'Wipe gently with a soft dry cotton cloth after wear. Condition full-grain calfskin seasonally and store with cedar shoe trees away from direct heat.',
  },
  {
    title: 'Suede & Velvet',
    description:
      'Brush in one direction using a soft crepe or suede brush to lift the nap. Keep in breathable dust bags to protect delicate fibres.',
  },
  {
    title: 'Woven, Mesh & Satin',
    description:
      'Spot-clean lightly with a damp microfibre cloth. Avoid soaking natural raffia or silk satin uppers, and air-dry naturally in shade.',
  },
  {
    title: 'Heel Tips & Soles',
    description:
      'Inspect stiletto heel caps regularly and replace worn tips early to protect the internal stem and preserve crisp balance.',
  },
] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* 1. Editorial Brand Manifesto Hero */}
      <section className="border-b border-light-outline-variant bg-light-secondary-container">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-gutter-xl lg:p-section flex flex-col items-start gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-on-secondary-container tracking-widest">
              The Atelier &amp; Story
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-secondary-container text-balance">
              Every Step Has a Style.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl">
              THE SOLE EDIT is a curated women&apos;s footwear fashion catalogue created in the
              spirit of international fashion magazines. Rather than an online storefront, it is a
              visual archive of proportion, colour, and quiet luxury.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xl">
              From 20 architectural heel silhouettes to artisanal Kolhapuri flats, tailored loafers,
              and knee-high boots, every pair is catalogued with material notes and sample INR
              pricing to inspire your personal wardrobe.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] w-full overflow-hidden border-t lg:border-t-0 lg:border-l border-light-outline-variant bg-light-surface-container">
            <EditorialImage
              src={IMAGES.editorialBanner}
              alt="Woman walking through a sunlit colonnade in linen dress and strappy heels"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Design Philosophy: Three Editorial Pillars */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              Editorial Footwear Philosophy
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              How Do We Curate Every Silhouette?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We select each pair across three standards—architectural balance, material honesty,
              and distraction-free magazine curation—to build an inspiring women&apos;s shoe size
              guide and footwear archive.
            </p>
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
            Balance, craft, and editorial clarity
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-sm">
            <Compass className="w-6 h-6 text-light-primary" aria-hidden="true" />
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Architectural Balance
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Whether a 105mm evening stiletto or a 35mm kitten heel, every silhouette is selected
              for heel pitch, cushioned arch geometry, and poised posture.
            </p>
          </article>

          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-sm">
            <Layers className="w-6 h-6 text-light-primary" aria-hidden="true" />
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Material Honesty
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We spotlight tactile materials—brushed Italian suede, full-grain calfskin,
              hand-braided Kolhapuri leather, satin, and breathable mesh—photographed in distinct
              editorial settings.
            </p>
          </article>

          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-sm">
            <BookOpen className="w-6 h-6 text-light-primary" aria-hidden="true" />
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Magazine Curation
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              No carts, pop-ups, or checkout clutter. THE SOLE EDIT is structured as a lookbook
              across Heels, Flats, Shoes, Boots, and seven occasion-led Collections.
            </p>
          </article>
        </div>
      </section>

      {/* 3. Craftsmanship & Atelier Visual Spread */}
      <section className="border-y border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
              <EditorialImage
                src={IMAGES.journal1}
                alt="Footwear design sketches and leather swatches on an atelier table"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
              <EditorialImage
                src={IMAGES.journal3}
                alt="Wooden shoe lasts and muted blush suede in sunlit atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              From Last to Lookbook
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Rooted in Heritage, Styled for Today
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Our palette—Warm Ivory, Chocolate Brown, Soft Beige, and Muted Blush—mirrors natural
              leather tones, travertine stone, and timeless wardrobe neutrals.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Alongside contemporary silhouettes, our Journal explores centuries of footwear
              history—from Persian riding heels and royal courts to modern runway architecture.
            </p>
            <div className="pt-gutter-sm">
              <a
                href={buildPath({ page: 'journal' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'journal' });
                }}
                className="inline-flex items-center gap-gutter-sm border border-light-primary text-light-primary px-gutter-xl py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg uppercase">Read the Journal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Footwear Care & Fit Guide */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
              Atelier Care Notes
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Material Care &amp; Women&apos;s Shoe Size Guide
            </h2>
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Preserving longevity across seasons
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {CARE_NOTES.map((note) => (
              <div
                key={note.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-sm uppercase tracking-widest text-light-primary">
                  {note.title}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {note.description}
                </p>
              </div>
            ))}
          </div>

          {/* Editorial Size Conversion Reference */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              Women&apos;s Size Guide (EU / UK / IND)
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant">
                    <th className="py-gutter-xs font-label text-label-sm uppercase text-light-on-surface-variant">
                      EU
                    </th>
                    <th className="py-gutter-xs font-label text-label-sm uppercase text-light-on-surface-variant">
                      UK / IND
                    </th>
                    <th className="py-gutter-xs font-label text-label-sm uppercase text-light-on-surface-variant">
                      US
                    </th>
                    <th className="py-gutter-xs font-label text-label-sm uppercase text-light-on-surface-variant">
                      Foot (cm)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-sm tabular-nums text-light-on-surface">
                  {SIZE_ROWS.map((row) => (
                    <tr key={row.eu}>
                      <td className="py-gutter-xs">{row.eu}</td>
                      <td className="py-gutter-xs">{row.ukInd}</td>
                      <td className="py-gutter-xs">{row.us}</td>
                      <td className="py-gutter-xs">{row.cm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              For pointed-toe stilettos and narrow slingbacks, consider sizing up half a size if
              between measurements.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Explore the Catalogue CTA Band */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              Continue Browsing
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Explore the Complete Footwear Edit
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={buildPath({ page: 'heels' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'heels' });
              }}
              className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-on-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">Heels Catalogue</span>
            </a>
            <a
              href={buildPath({ page: 'collections' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'collections' });
              }}
              className="inline-flex items-center gap-gutter-sm border border-light-primary text-light-primary px-gutter-xl py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">Curated Collections</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

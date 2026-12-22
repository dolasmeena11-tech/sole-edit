import { HOME_HEEL_EDIT, IMAGES, LOOKBOOK_ITEMS } from '../data/catalogue';
import type { RouteState } from '../data/types';
import { buildPath } from '../utils/routes';
import { EditorialImage } from '../components/EditorialImage';
import { FaqSection } from '../components/FaqSection';

interface HomePageProps {
  onNavigate: (route: RouteState) => void;
}

const DETAILS_ITEMS = [
  {
    title: 'Red Sole Stilettos',
    image: IMAGES.detailRedSole,
    alt: 'Red sole lacquered stiletto slingback detail',
    target: { page: 'heels' as const, category: 'Stiletto Heels' },
  },
  {
    title: 'Pointed-Toe Pumps',
    image: IMAGES.heelDorsayNude,
    alt: 'Pointed-toe pump silhouette close-up',
    target: { page: 'heels' as const, category: "D'Orsay Heels" },
  },
  {
    title: 'Sculptural Heel Structures',
    image: IMAGES.heelSculpturalGold,
    alt: 'Sculptural metallic heel architecture close-up',
    target: { page: 'collections' as const },
  },
  {
    title: 'Embellished Footwear',
    image: IMAGES.heelCrystalChampagne,
    alt: 'Crystal embellished evening footwear close-up',
    target: { page: 'collections' as const },
  },
];

const JOURNAL_CARDS = [
  {
    meta: 'Fashion History · 8 Min Read',
    title: "The History of High Heels: From Men's Fashion to a Women's Style Icon.",
    image: IMAGES.blogIntroCollage,
    alt: 'Archival collage contrasting embroidered silk court heels with minimalist modern stilettos',
    target: { page: 'journal' as const },
  },
  {
    meta: 'Archive Essay · 6 Min Read',
    title: "The Evolution of Women's Footwear Through the Decades.",
    image: IMAGES.blog20thCentury,
    alt: 'Vintage 1920s T-strap evening heels alongside mid-century pointed stiletto pumps',
    target: { page: 'journal' as const, anchor: 'modern-rise' },
  },
  {
    meta: 'Silhouette Guide · 5 Min Read',
    title: 'Stilettos vs Block Heels: Understanding the Difference.',
    image: IMAGES.journal1,
    alt: 'Footwear sketches and warm leather swatches comparing stiletto and block heel profiles',
    target: { page: 'heels' as const, category: 'Block Heels' },
  },
  {
    meta: 'Editorial Advice · 4 Min Read',
    title: 'The Art of Choosing the Perfect Pair of Heels.',
    image: IMAGES.journal2,
    alt: 'Curated selection of neutral leather pumps and heels arranged in warm editorial light',
    target: { page: 'about' as const },
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* 1. HERO SECTION – THE SIGNATURE EDIT */}
      <section className="relative w-full bg-light-surface overflow-hidden border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto relative min-h-[540px] lg:min-h-[680px] flex flex-col justify-between px-gutter-lg py-section">
          <div className="relative w-full aspect-[16/10] lg:aspect-[16/9] max-h-[620px] overflow-hidden bg-light-surface">
            <EditorialImage
              src={IMAGES.heroRedline}
              alt="Female model striding in flowing cream wool coat, charcoal trousers, and black slingback heels with burgundy-red lacquered heels"
              className="w-full h-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 1232px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-surface/85 via-transparent to-light-surface/30 pointer-events-none" />

            {/* Oversized Burgundy Serif Headline Spanning Across Hero */}
            <div className="absolute inset-x-0 top-6 sm:top-10 lg:top-10 text-center px-gutter-md pointer-events-none">
              <h1 className="inline-block bg-light-surface/90 px-gutter-lg py-gutter-xs font-display text-display-lg-mobile sm:text-display-md lg:text-display-lg text-light-primary uppercase tracking-tight leading-none text-balance">
                THE ART OF EVERY STEP
              </h1>
            </div>

            {/* Bottom-Right Subtitle + Burgundy Rectangular CTA */}
            <div className="hidden lg:flex lg:absolute lg:right-10 lg:bottom-10 bg-light-surface/90 border border-light-outline-variant p-gutter-xl max-w-sm flex-col items-start gap-gutter-md">
              <p className="font-label text-label-md uppercase text-light-on-surface tracking-widest">
                A curated women&apos;s footwear catalogue &amp; lookbook.
              </p>
              <a
                href={buildPath({ page: 'heels' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'heels' });
                }}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-none uppercase tracking-widest hover:bg-deep-wine focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg uppercase">Explore the Collection</span>
              </a>
            </div>
          </div>

          {/* Mobile / Tablet CTA Card below Hero image */}
          <div className="lg:hidden bg-light-surface/95 border border-light-outline-variant p-gutter-lg max-w-sm flex flex-col items-start gap-gutter-md mt-gutter-md">
            <p className="font-label text-label-md uppercase text-light-on-surface tracking-widest">
              A curated women&apos;s footwear catalogue &amp; lookbook.
            </p>
            <a
              href={buildPath({ page: 'heels' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'heels' });
              }}
              className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md rounded-none uppercase tracking-widest hover:bg-deep-wine focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase">Explore the Collection</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. THE LOOKBOOK — Asymmetrical Editorial Collage */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section lg:py-16">
        <div className="mb-gutter-xl">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary uppercase tracking-tight">
            THE LOOKBOOK
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {LOOKBOOK_ITEMS.map((look) => (
            <a
              key={look.id}
              href={buildPath({ page: look.targetPage, category: look.targetCategory })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: look.targetPage, category: look.targetCategory });
              }}
              className={`lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-gutter-md cursor-pointer group ${
                look.reverseOnDesktop ? 'items-start lg:pt-gutter-xl' : 'items-end'
              }`}
            >
              {look.reverseOnDesktop ? (
                <>
                  <div className="sm:col-span-4 flex flex-col gap-gutter-md order-2 sm:order-1">
                    <div className="aspect-square overflow-hidden bg-light-surface-container">
                      <EditorialImage
                        src={look.closeupImage}
                        alt={look.closeupAlt}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 17vw"
                        className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                      />
                    </div>
                    <p className="font-label text-label-md uppercase text-light-on-surface tracking-widest leading-relaxed group-hover:text-light-primary transition-colors">
                      {look.labelLine1}
                      <br />
                      {look.labelLine2}
                    </p>
                  </div>
                  <div className="sm:col-span-8 aspect-[3/4] overflow-hidden bg-light-surface-container order-1 sm:order-2">
                    <EditorialImage
                      src={look.mainImage}
                      alt={look.mainAlt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="sm:col-span-8 aspect-[3/4] overflow-hidden bg-light-surface-container">
                    <EditorialImage
                      src={look.mainImage}
                      alt={look.mainAlt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-4 flex flex-col gap-gutter-md">
                    <div className="aspect-square overflow-hidden bg-light-surface-container">
                      <EditorialImage
                        src={look.closeupImage}
                        alt={look.closeupAlt}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 17vw"
                        className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                      />
                    </div>
                    <p className="font-label text-label-md uppercase text-light-on-surface tracking-widest leading-relaxed group-hover:text-light-primary transition-colors">
                      {look.labelLine1}
                      <br />
                      {look.labelLine2}
                    </p>
                  </div>
                </>
              )}
            </a>
          ))}
        </div>
      </section>

      {/* 3. THE HEEL EDIT (16 Silhouettes in 4-Column Grid) */}
      <section
        id="heel-edit"
        className="border-y border-light-outline-variant bg-light-surface-container-low py-section lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary uppercase tracking-tight">
                THE HEEL EDIT
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Designed to make an entrance.
              </p>
            </div>
            <a
              href={buildPath({ page: 'heels' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'heels' });
              }}
              className="self-start md:self-auto font-label text-label-md uppercase text-light-primary border-b border-light-primary pb-gutter-xs tracking-widest hover:text-deep-wine whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Heels
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {HOME_HEEL_EDIT.map((heel) => (
              <a
                key={heel.id}
                href={buildPath({ page: 'heels', category: heel.filterCategory })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'heels', category: heel.filterCategory });
                }}
                className="group text-left bg-light-surface-container-lowest border border-light-outline-variant flex flex-col hover:border-light-primary transition-colors duration-state-change cursor-pointer"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container">
                  <EditorialImage
                    src={heel.image}
                    alt={`${heel.alt} — ${heel.category}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-md flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    {heel.category}
                  </span>
                  <div className="flex items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {heel.name}
                    </h3>
                    <span className="font-body text-label-md text-light-on-surface tabular-nums shrink-0">
                      {heel.priceDisplay}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DETAILS THAT DEFINE */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section lg:py-16">
        <div className="mb-gutter-xl">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary uppercase tracking-tight">
            DETAILS THAT DEFINE
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {DETAILS_ITEMS.map((item) => {
            const targetHref = buildPath(item.target);
            return (
              <article key={item.title} className="flex flex-col gap-gutter-sm">
                <a
                  href={targetHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.target);
                  }}
                  className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container block cursor-pointer group"
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                  />
                </a>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <a
                  href={targetHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.target);
                  }}
                  className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 tracking-widest hover:text-light-primary self-start cursor-pointer"
                >
                  View {item.title}
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. BEYOND HEELS — Asymmetrical Editorial Category Layouts */}
      <section className="border-t border-light-outline-variant bg-light-surface-container py-section lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary uppercase tracking-tight">
              BEYOND HEELS
            </h2>
          </div>

          {/* Top Asymmetrical Row: 7 cols + 5 cols */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-lg items-stretch">
            <a
              href={buildPath({ page: 'flats' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'flats' });
              }}
              className="lg:col-span-7 group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <EditorialImage
                  src={IMAGES.catFlats}
                  alt="The Flat Edit — artisanal leather ballet flats"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg border-t border-light-outline-variant flex items-end justify-between gap-gutter-md w-full">
                <div>
                  <h3 className="font-display text-headline-md text-light-primary uppercase tracking-wide">
                    THE FLAT EDIT
                  </h3>
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    Ballet, Mesh &amp; Slides
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 tracking-widest shrink-0">
                  Explore Flats
                </span>
              </div>
            </a>

            <a
              href={buildPath({ page: 'shoes' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'shoes' });
              }}
              className="lg:col-span-5 group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] lg:flex-1 w-full overflow-hidden">
                <EditorialImage
                  src={IMAGES.shoeSneakerWhite}
                  alt="The Sneaker Edit — minimalist leather court sneakers"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg border-t border-light-outline-variant flex items-end justify-between gap-gutter-md w-full">
                <div>
                  <h3 className="font-display text-headline-md text-light-primary uppercase tracking-wide">
                    THE SNEAKER EDIT
                  </h3>
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    Clean Court &amp; High-Tops
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 tracking-widest shrink-0">
                  Explore Shoes
                </span>
              </div>
            </a>
          </div>

          {/* Second Asymmetrical Row: 4 cols + 4 cols + 4 cols */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
            <a
              href={buildPath({ page: 'shoes', category: 'Penny Loafers' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'shoes', category: 'Penny Loafers' });
              }}
              className="md:col-span-4 group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <EditorialImage
                  src={IMAGES.shoeLoaferBurgundy}
                  alt="The Loafer Edit — burgundy calfskin loafers"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg border-t border-light-outline-variant flex items-end justify-between gap-gutter-md w-full">
                <div>
                  <h3 className="font-display text-headline-sm text-light-primary uppercase tracking-wide">
                    THE LOAFER EDIT
                  </h3>
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    Tailored Classics
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 tracking-widest shrink-0">
                  Explore Loafers
                </span>
              </div>
            </a>

            <a
              href={buildPath({ page: 'boots' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'boots' });
              }}
              className="md:col-span-4 group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <EditorialImage
                  src={IMAGES.catBoots}
                  alt="The Boot Edit — sculpted ankle and knee-high boots"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg border-t border-light-outline-variant flex items-end justify-between gap-gutter-md w-full">
                <div>
                  <h3 className="font-display text-headline-sm text-light-primary uppercase tracking-wide">
                    THE BOOT EDIT
                  </h3>
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    Ankle, Chelsea &amp; Western
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 tracking-widest shrink-0">
                  Explore Boots
                </span>
              </div>
            </a>

            <a
              href={buildPath({ page: 'flats', category: 'Kolhapuri Flats' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'flats', category: 'Kolhapuri Flats' });
              }}
              className="md:col-span-4 group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <EditorialImage
                  src={IMAGES.flatSandalOlive}
                  alt="The Sandal Edit — strappy leather resort sandals"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg border-t border-light-outline-variant flex items-end justify-between gap-gutter-md w-full">
                <div>
                  <h3 className="font-display text-headline-sm text-light-primary uppercase tracking-wide">
                    THE SANDAL EDIT
                  </h3>
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                    Strappy &amp; Kolhapuri
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 tracking-widest shrink-0">
                  Explore Sandals
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 6. THE FASHION JOURNAL — Magazine Editorial Grid */}
      <section id="journal" className="max-w-7xl mx-auto px-gutter-lg py-section lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline-variant pb-gutter-md">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary uppercase tracking-tight">
            THE FASHION JOURNAL
          </h2>
          <a
            href={buildPath({ page: 'journal' })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'journal' });
            }}
            className="self-start md:self-auto font-label text-label-md uppercase text-light-primary border-b border-light-primary pb-gutter-xs tracking-widest hover:text-deep-wine whitespace-nowrap shrink-0 cursor-pointer"
          >
            Read All Essays
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {JOURNAL_CARDS.map((card) => {
            const href = buildPath(card.target);
            return (
              <article
                key={card.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between"
              >
                <div>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(card.target);
                    }}
                    className="aspect-[4/3] w-full overflow-hidden block cursor-pointer group"
                  >
                    <EditorialImage
                      src={card.image}
                      alt={card.alt}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                    />
                    <span className="sr-only">{card.title}</span>
                  </a>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant tracking-widest">
                      {card.meta}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {card.title}
                    </h3>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm">
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(card.target);
                    }}
                    className="font-label text-label-sm uppercase text-light-primary underline underline-offset-4 tracking-widest hover:text-deep-wine cursor-pointer"
                  >
                    Read Story<span className="sr-only">: {card.title}</span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* 7. EDITORIAL Q&A — Frequently Asked Questions (SEO H2 QnA) */}
      <FaqSection onNavigate={onNavigate} />
    </>
  );
}

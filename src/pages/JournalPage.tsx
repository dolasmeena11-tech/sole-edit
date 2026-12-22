import { ArrowRight } from 'lucide-react';
import { IMAGES, JOURNAL_HEEL_TYPES, RELATED_STORIES } from '../data/catalogue';
import type { RouteState } from '../data/types';
import { buildPath } from '../utils/routes';
import { EditorialImage } from '../components/EditorialImage';

interface JournalPageProps {
  onNavigate: (route: RouteState) => void;
}

const TOC_ITEMS = [
  { id: 'origin', label: '1. Where Did High Heels Originate?' },
  { id: 'europe', label: '2. How Did High Heels Become Popular in Europe?' },
  { id: 'louis-xiv', label: '3. Why Did King Louis XIV Make Red Heels Famous?' },
  { id: 'women-adopted', label: '4. When Did Women Start Wearing High Heels?' },
  { id: 'men-stopped', label: '5. Why Did Men Stop Wearing High Heels?' },
  { id: 'modern-rise', label: '6. The 19th and 20th Centuries' },
  { id: 'heel-types', label: '7. The Evolution of Different Types of Heels' },
  { id: 'modern-fashion', label: '8. How Are High Heels Worn in Modern Fashion?' },
  { id: 'journey-continues', label: '9. From Persian Battlefields to Runways' },
] as const;

const TOPICS = [
  { label: 'History of High Heels', featured: true },
  { label: 'Origin of High Heels', featured: false },
  { label: 'Evolution of High Heels', featured: false },
  { label: "History of Women's Heels", featured: false },
] as const;

export function JournalPage({ onNavigate }: JournalPageProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Editorial Article Masthead */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-5xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest px-gutter-sm py-gutter-xs bg-light-secondary text-light-on-secondary rounded-sm">
                Fashion History
              </span>
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                Pillar Feature
              </span>
            </div>
            <div className="flex items-center gap-gutter-md text-light-on-surface-variant">
              <span className="font-body text-body-sm">/journal/history-of-high-heels</span>
              <span className="font-body text-body-sm tabular-nums">8 min read</span>
            </div>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            The History of High Heels: From Men&apos;s Fashion to a Women&apos;s Style Icon
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
            Discover the fascinating history of high heels, from Persian horseback riders and
            European kings to modern women&apos;s fashion.
          </p>

          {/* Topic Bar */}
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              Topics:
            </span>
            {TOPICS.map((topic) => (
              <span
                key={topic.label}
                className={`font-label text-label-sm px-gutter-sm py-gutter-xs bg-light-surface-container-lowest border border-light-outline-variant rounded-full ${
                  topic.featured ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                {topic.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Introduction Image */}
      <section className="max-w-6xl mx-auto px-gutter-lg pt-gutter-xl">
        <figure className="flex flex-col gap-gutter-sm">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
            <EditorialImage
              src={IMAGES.blogIntroCollage}
              alt="Collage of vintage embroidered silk heels and modern minimalist high heels on warm ivory linen and travertine"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="font-body text-body-sm text-light-on-surface-variant">
            From 18th-century embroidered silk court shoes to modern sculptural stilettos — a
            centuries-long dialogue in height and silhouette.
          </figcaption>
        </figure>
      </section>

      {/* Main Editorial Article Grid */}
      <section className="max-w-6xl mx-auto px-gutter-lg py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Sticky Sidebar: Table of Contents & Internal Catalogue Links */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            <nav
              aria-label="Article contents"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant border-b border-light-outline-variant pb-gutter-xs">
                In This Essay
              </span>
              <ol className="flex flex-col gap-gutter-sm">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="text-left font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Explore Related Catalogues */}
            <div className="bg-light-secondary-container border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-secondary-container">
                Explore Related Catalogues
              </span>
              <div className="flex flex-col gap-gutter-sm">
                <a
                  href={buildPath({ page: 'heels' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'heels' });
                  }}
                  className="flex items-center justify-between gap-gutter-sm p-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors cursor-pointer"
                >
                  <span className="font-body text-body-sm text-light-on-surface">
                    Women&apos;s Heels Catalogue
                  </span>
                  <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={buildPath({ page: 'heels', category: 'Stiletto Heels' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'heels', category: 'Stiletto Heels' });
                  }}
                  className="flex items-center justify-between gap-gutter-sm p-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors cursor-pointer"
                >
                  <span className="font-body text-body-sm text-light-on-surface">
                    Stiletto Heels Collection
                  </span>
                  <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={buildPath({ page: 'heels', category: 'Block Heels' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'heels', category: 'Block Heels' });
                  }}
                  className="flex items-center justify-between gap-gutter-sm p-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors cursor-pointer"
                >
                  <span className="font-body text-body-sm text-light-on-surface">
                    Block Heels Collection
                  </span>
                  <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={buildPath({ page: 'flats' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'flats' });
                  }}
                  className="flex items-center justify-between gap-gutter-sm p-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors cursor-pointer"
                >
                  <span className="font-body text-body-sm text-light-on-surface">
                    Flats &amp; Shoes Catalogue
                  </span>
                  <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>

          {/* Right Main Essay Content */}
          <article className="lg:col-span-8 flex flex-col gap-section">
            {/* Introduction */}
            <div className="flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                Before becoming a symbol of femininity, elegance and confidence, high heels had a
                completely different purpose. Surprisingly, they were originally designed for men!
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Think of high heels, and images of glamorous red carpets, fashion runways, elegant
                dresses and powerful women immediately come to mind. Today, heels are considered one
                of the most iconic elements of women&apos;s fashion.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                But have you ever wondered who invented high heels? Or why people started wearing
                them in the first place?
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                The history of high heels is much more interesting than you might imagine. From
                Persian warriors riding horses to European kings displaying their wealth, high heels
                have travelled through centuries of changing fashion, culture and social identity.
              </p>
              <p className="font-body text-body-md text-light-on-surface text-pretty font-semibold">
                Let&apos;s take a step back in time and explore how this iconic footwear evolved.
              </p>
            </div>

            {/* Section 1 */}
            <section
              id="origin"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                1. Where Did High Heels Originate?
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface text-pretty font-semibold">
                  High heels originated in 10th-century Persia as practical riding footwear for men,
                  not as women&apos;s fashion shoes.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  One of the earliest well-documented uses of heeled footwear dates back to
                  10th-century Persia (modern-day Iran). Persian cavalry soldiers wore shoes with
                  raised heels to help their feet stay securely positioned in the stirrups while
                  riding horses.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  This design served a practical purpose. It helped riders maintain stability while
                  standing in their stirrups and using bows and arrows during battle.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  In other words, heels were initially associated with horseback riding, military
                  function and practicality rather than fashion.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  There is no single universally established inventor of the high heel, but Persian
                  riding footwear played an important role in its development.
                </p>
              </div>
              <figure className="flex flex-col gap-gutter-sm mt-gutter-sm">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
                  <EditorialImage
                    src={IMAGES.blogPersianRider}
                    alt="10th-century Persian cavalry horseback rider wearing raised-heel leather riding footwear in stirrups"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                  10th-century Persian cavalry riders relied on raised heels to lock securely into
                  stirrups while shooting arrows on horseback.
                </figcaption>
              </figure>
            </section>

            {/* Section 2 */}
            <section
              id="europe"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                2. How Did High Heels Become Popular in Europe?
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  During the late 16th and early 17th centuries, European interest in Persia
                  increased through diplomatic relationships and trade.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Persian footwear caught the attention of European aristocrats, who began adopting
                  heeled shoes as fashionable accessories.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  However, heels were not simply about appearance. They represented power,
                  masculinity, wealth and social status.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Men from wealthy European families began wearing elevated footwear to distinguish
                  themselves from ordinary working people. The higher the heel, the more exclusive
                  the footwear appeared.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  What started as practical riding equipment was gradually becoming a statement of
                  luxury.
                </p>
              </div>
              <figure className="flex flex-col gap-gutter-sm mt-gutter-sm">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
                  <EditorialImage
                    src={IMAGES.blogEuropeanMen}
                    alt="17th-century European aristocratic men wearing elevated leather court heels"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                  17th-century European noblemen adopted elevated heels as an unmistakable emblem of
                  wealth, leisure, and status.
                </figcaption>
              </figure>
            </section>

            {/* Section 3 */}
            <section
              id="louis-xiv"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                3. Why Did King Louis XIV Make Red Heels Famous?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
                <div className="md:col-span-7 flex flex-col gap-gutter-md">
                  <p className="font-body text-body-md text-light-on-surface text-pretty font-semibold">
                    King Louis XIV of France popularized red heels to signal royal authority,
                    wealth, and exclusive court privilege.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    One of the most interesting personalities in the history of high heels was King
                    Louis XIV of France, popularly known as the Sun King.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    During the 17th century, Louis XIV became famous for his extravagant clothing,
                    elaborate royal ceremonies and luxurious lifestyle. He particularly favoured
                    high heels with red soles or heels.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Red heels became associated with royal privilege, wealth and power. Access to
                    this fashion was restricted to members of his royal court.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    His footwear became an important part of his public image, demonstrating how
                    fashion could communicate authority and social position. Interestingly, men
                    wearing heels was completely normal among European aristocrats during this
                    period.
                  </p>
                </div>
                <figure className="md:col-span-5 flex flex-col gap-gutter-sm">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
                    <EditorialImage
                      src={IMAGES.blogLouisXiv}
                      alt="Portrait of King Louis XIV of France showing his signature red-heeled court shoes"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                    King Louis XIV restricted crimson-dyed heels to his royal court as a visible
                    mark of favour.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* Section 4 */}
            <section
              id="women-adopted"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                4. When Did Women Start Wearing High Heels?
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Women gradually adopted high heels during the 17th century. Initially, both men
                  and women wore elevated footwear, but their preferences began to differ. Men
                  generally favoured wider, sturdier heels, while women increasingly preferred
                  narrower, more decorative designs.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  By the 18th century, heels had become an important element of women&apos;s
                  aristocratic fashion. During this period, shoes featured beautiful fabrics,
                  embroidery, decorative buckles and elaborate detailing.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Another interesting footwear trend was the chopine, a type of elevated platform
                  shoe worn by women in parts of Europe, particularly Italy and Venice. Some chopines
                  were extraordinarily tall and were associated with wealth and social status. These
                  shoes demonstrate that the desire to appear taller and make a fashion statement
                  existed centuries before modern platform heels.
                </p>
              </div>
              <figure className="flex flex-col gap-gutter-sm mt-gutter-sm">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
                  <EditorialImage
                    src={IMAGES.blog18thWomens}
                    alt="18th-century women's embroidered silk brocade high-heeled shoes with curved heels and buckles"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                  18th-century women&apos;s footwear showcased silk brocade, metallic embroidery,
                  and sculpted Louis heels.
                </figcaption>
              </figure>
            </section>

            {/* Section 5 */}
            <section
              id="men-stopped"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                5. Why Did Men Stop Wearing High Heels?
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  If men originally popularised high heels in European fashion, why are they now
                  primarily associated with women? The answer lies in changing fashion trends and
                  social attitudes.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  During the 18th century, European men&apos;s fashion gradually moved towards
                  simpler, more practical clothing. Men&apos;s footwear became flatter and more
                  functional, while decorative fashion increasingly became associated with
                  femininity.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Following the French Revolution, extravagant aristocratic fashion also lost
                  popularity. As a result, high heels gradually disappeared from mainstream
                  men&apos;s fashion while remaining popular in women&apos;s wardrobes. This was one
                  of the major turning points that shaped how society views high heels today.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section
              id="modern-rise"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                6. The 19th and 20th Centuries: The Rise of Women&apos;s Heels
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  During the 19th century, high heels gradually returned to women&apos;s fashion.
                  They became popular in button boots, lace-up footwear and elegant evening shoes.
                  The development of photography, industrial manufacturing and changing clothing
                  trends helped footwear become an increasingly important fashion statement.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  The 1920s brought another major transformation. As women&apos;s clothing evolved,
                  skirts became shorter and footwear received greater attention. Heels became an
                  important accessory for evening fashion and social occasions.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  By the middle of the 20th century, the modern stiletto heel emerged as an iconic
                  footwear design. Its thin, elongated heel created a distinctive silhouette and
                  quickly became associated with glamour, sophistication and high fashion.
                </p>
              </div>
              <figure className="flex flex-col gap-gutter-sm mt-gutter-sm">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
                  <EditorialImage
                    src={IMAGES.blog20thCentury}
                    alt="Vintage 1920s Art Deco T-strap heels and 1950s classic pointed stiletto pumps"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                  From 1920s Art Deco evening T-straps to the mid-century stiletto revolution,
                  modern engineering reshaped the heel.
                </figcaption>
              </figure>
            </section>

            {/* Section 7: Labelled Visual Collection of Different Heel Types */}
            <section
              id="heel-types"
              className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  7. The Evolution of Different Types of Heels
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Today, high heels are available in countless shapes, sizes and designs. They are
                  no longer limited to traditional formal footwear. Designers experiment with
                  materials, structures, colours and heel shapes to create something unique.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                {JOURNAL_HEEL_TYPES.map((card) => (
                  <a
                    key={card.title}
                    href={buildPath({ page: 'heels', category: card.filterCategory })}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'heels', category: card.filterCategory });
                    }}
                    className="group text-left h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary transition-colors cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                      <EditorialImage
                        src={card.image}
                        alt={`${card.title} — ${card.description}`}
                        sizes="(max-width: 640px) 100vw, 400px"
                        className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                      />
                    </div>
                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        {card.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {card.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                The evolution of these designs shows how footwear has transformed from a functional
                necessity into an expression of creativity and individuality.
              </p>
            </section>

            {/* Section 8 */}
            <section
              id="modern-fashion"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                8. How Are High Heels Worn in Modern Fashion?
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface text-pretty font-semibold">
                  In modern fashion, high heels serve as versatile expressions of personal style,
                  balancing sculptural silhouettes with cushioned everyday comfort.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  In today&apos;s fashion industry, high heels represent much more than height. They
                  are an expression of personal style, confidence and individuality.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  From luxury fashion houses to everyday footwear brands, designers continuously
                  introduce new interpretations of classic heel designs. Some women prefer minimal
                  nude pumps, while others choose bold metallic stilettos, embellished sandals or
                  unconventional sculptural heels.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Social media, celebrity fashion, fashion weeks and popular culture have also
                  influenced how women discover and style their footwear. Comfort has become an
                  increasingly important consideration too. Modern collections offer different heel
                  heights, cushioned soles and alternative designs to accommodate different
                  preferences.
                </p>
                <p className="font-body text-body-md text-light-on-surface text-pretty font-semibold">
                  High heels have evolved, and so have the people who wear them.
                </p>
              </div>
              <figure className="flex flex-col gap-gutter-sm mt-gutter-sm">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
                  <EditorialImage
                    src={IMAGES.blogModernRunway}
                    alt="Contemporary luxury fashion runway heels on a sunlit stone catwalk"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                  Contemporary runways balance sculptural silhouettes with architectural comfort and
                  individual expression.
                </figcaption>
              </figure>
            </section>

            {/* Section 9: Conclusion */}
            <section
              id="journey-continues"
              className="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant"
            >
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                9. From Persian Battlefields to Fashion Runways: The Journey Continues
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  The journey of high heels is a fascinating example of how fashion changes with
                  society. What began as functional footwear for Persian horseback riders eventually
                  became a symbol of royalty, wealth, femininity and personal expression.
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Today, high heels are available in endless styles, from timeless classics to
                  experimental designer creations. And perhaps that is what makes them so
                  fascinating: a simple change in footwear design became one of the most
                  recognisable fashion statements in history.
                </p>
              </div>

              {/* Editorial Brand Sign-off */}
              <div className="bg-light-secondary-container border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-sm mt-gutter-sm">
                <p className="font-body text-body-lg text-light-on-secondary-container text-pretty">
                  At THE SOLE EDIT, we celebrate every version of this journey, because every step
                  has a story, and every pair has a personality.
                </p>
                <span className="font-headline text-headline-sm text-light-primary tracking-widest uppercase">
                  THE SOLE EDIT — Every Step Has a Style.
                </span>
              </div>
            </section>
          </article>
        </div>
      </section>

      {/* Related Fashion History Stories */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                Further Reading
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Related Fashion History Stories
              </h2>
            </div>
            <a
              href={buildPath({ page: 'heels' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'heels' });
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-light-primary hover:underline cursor-pointer"
            >
              <span>Browse Heels Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {RELATED_STORIES.slice(0, 3).map((story) => (
              <article
                key={story.title}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                    {story.kicker}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {story.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {story.description}
                  </p>
                </div>
                <a
                  href={buildPath({ page: story.targetPage, category: story.targetCategory })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: story.targetPage, category: story.targetCategory });
                  }}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-light-primary hover:underline self-start cursor-pointer"
                >
                  <span>{story.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {RELATED_STORIES.slice(3, 5).map((story) => (
              <article
                key={story.title}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                    {story.kicker}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {story.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {story.description}
                  </p>
                </div>
                <a
                  href={buildPath({ page: story.targetPage, category: story.targetCategory })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: story.targetPage, category: story.targetCategory });
                  }}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-light-primary hover:underline self-start cursor-pointer"
                >
                  <span>{story.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          {/* Historical References & Museum Sources */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              Historical References &amp; Museum Sources
            </span>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <li className="font-body text-body-sm text-light-on-surface-variant">
                Bata Shoe Museum — <em>Standing TALL: The Curious History of Men in Heels</em>
              </li>
              <li className="font-body text-body-sm text-light-on-surface-variant">
                Google Arts &amp; Culture — <em>The High-Life: A History of Men in Heels</em>
              </li>
              <li className="font-body text-body-sm text-light-on-surface-variant">
                Swiss National Museum —{' '}
                <em>High Heels: From the Battlefield to the Height of Fashion</em>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

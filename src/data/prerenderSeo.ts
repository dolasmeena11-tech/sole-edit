import {
  BOOTS_PRODUCTS,
  COLLECTIONS_DATA,
  FLATS_PRODUCTS,
  HEELS_PRODUCTS,
  SHOES_PRODUCTS,
} from './catalogue';
import { ROUTE_SEO_LIST, SITE_ORIGIN, type RouteSeoMeta } from './routeSeo';
import type { PageId, ProductItem } from './types';

export const JOURNAL_DATE_PUBLISHED = '2026-12-20T09:00:00Z';
export const JOURNAL_DATE_MODIFIED = '2026-12-28T12:30:00Z';

export const NAV_LINKS: ReadonlyArray<{ label: string; href: string; page: PageId }> = [
  { label: 'Home', href: '/', page: 'home' },
  { label: 'Collections', href: '/collections', page: 'collections' },
  { label: 'Heels', href: '/collections/heels', page: 'heels' },
  { label: 'Flats', href: '/collections/flats', page: 'flats' },
  { label: 'Shoes', href: '/collections/shoes', page: 'shoes' },
  { label: 'Boots', href: '/collections/boots', page: 'boots' },
  { label: 'Journal', href: '/journal/history-of-high-heels', page: 'journal' },
  { label: 'About', href: '/about', page: 'about' },
];

interface RouteFallbackContent {
  eyebrow: string;
  h1: string;
  paragraphs: string[];
  listHeading?: string;
  listItems?: string[];
}

const ROUTE_FALLBACK: Record<PageId, RouteFallbackContent> = {
  home: {
    eyebrow: 'Women’s Footwear Catalogue & Editorial Lookbook',
    h1: 'THE ART OF EVERY STEP',
    paragraphs: [
      'THE SOLE EDIT is a curated women’s footwear fashion catalogue and editorial lookbook created in the spirit of international print magazines. Rather than a conventional online store cluttered with carts or checkout pop-ups, this visual archive celebrates silhouette, proportion, colour, and quiet luxury across 54 thoughtfully documented pairs.',
      'Explore four core catalogues designed to inspire every season and wardrobe occasion: 20 architectural women’s heels spanning razor-sharp stilettos, sculptural brass heels, block heels, kitten heels, slingbacks, Mary Janes, wedges, and platforms; 12 refined women’s flats including glove-soft lambskin ballet flats, sheer woven mesh flats, pearl-embellished satin styles, minimalist slides, and heritage Kolhapuri flats; 14 tailored women’s shoes uniting crisp court sneakers, retro runners, horsebit loafers, lug-sole loafers, wingtip oxfords, and velvet Mary Janes; and 8 seasonal women’s boots across ankle, Chelsea, knee-high, Western suede, combat, platform, and stretch-knit sock silhouettes.',
      'Beyond the catalogues, our Lookbook pairs signature silhouettes with styling notes, seven occasion-led Curated Collections group favourites for the office, after-dark evenings, weddings, minimalist wardrobes, and weekends, and the Fashion Journal traces the cultural evolution of high heels from 10th-century Persian riding boots to modern runways. Visit our About and Care guide for EU, UK, IND, and US size conversions alongside material care notes for calfskin, suede, satin, and woven leather.',
    ],
    listHeading: 'Signature Editorial Highlights',
    listItems: [
      '20 Heels Silhouettes — Stilettos, Block, Kitten, Slingbacks, Platforms, Wedges, Mary Janes & Sculptural Heels',
      '12 Flats Silhouettes — Ballet, Sheer Mesh, Satin, Pearl-Embellished, Woven Slides, T-Strap & Heritage Kolhapuri',
      '14 Shoes Silhouettes — Classic Court Sneakers, Retro Runners, Loafers, Backless Mules, Oxfords & Velvet Mary Janes',
      '8 Boots Silhouettes — Ankle, Polished Chelsea, Knee-High, Western Suede, Combat, Platform & Sock Boots',
      '7 Curated Collections — Office Edit, After Dark, Minimalist, Wedding, Weekend, Statement & Everyday Luxury',
      'Fashion History Journal — The History of High Heels from 10th-Century Persia to Contemporary Runways',
    ],
  },
  collections: {
    eyebrow: 'Curated Wardrobe Edits',
    h1: 'Curated Footwear Collections',
    paragraphs: [
      'Browse seven occasion-led footwear collections curated from the 54 silhouettes archived in THE SOLE EDIT. Each edit brings together complementary heel heights, leathers, suedes, satins, and neutral tones to make wardrobe planning intuitive—whether dressing for tailored office mornings, evening celebrations, minimalist capsule wardrobes, or relaxed weekends.',
      'The Office Edit highlights pointed pumps, 45mm kitten heels, and polished horsebit loafers suited for structured tailoring and long hours. After Dark gathers mirror-silver stilettos, rhinestone pumps, and high-shine silhouettes created for midnight entrances. The Minimalist Edit distils clean architectural lines in sand-nude D’Orsay pumps, lambskin ballet flats, and unadorned leather sandals, while The Wedding Edit celebrates luminous champagne pearls, golden strappy sandals, and ivory silk bow pumps.',
      'For off-duty ease, Weekend Essentials pairs optic-white court sneakers, woven emerald slides, and breathable mesh runners. The Statement Edit spotlights sculptural brass geometry, feather accents, and elevated platforms, and Everyday Luxury balances burnished cognac slingbacks, suede backless mules, and sculpted low block heels designed for effortless daily wear.',
    ],
    listHeading: 'All Seven Curated Edits',
    listItems: COLLECTIONS_DATA.map((c) => `${c.name} (${c.subtitle}) — ${c.description}`),
  },
  heels: {
    eyebrow: 'Signature Category · 20 Silhouettes',
    h1: "The Women's Heels Edit",
    paragraphs: [
      'Twenty architectural women’s heels crafted for poise, movement, and evening drama—from razor-sharp 95mm stiletto heels and sculpted brass heels to poised 45mm kitten heels and 55mm architectural block heels. Every pair in THE SOLE EDIT Heels Catalogue is documented with heel profile geometry, tactile material notes, silhouette classification, and sample INR reference pricing.',
      'Our curated edit spans everyday formal staples like burnished cognac office slingbacks, jet-black Italian suede kitten heels, warm nude patent D’Orsay pumps, and twin-strap noir patent Mary Janes. For garden afternoons and warm-weather tailoring, explore continuous ivory canvas wedges, braided natural jute espadrille wedges, terracotta suede mules, and burgundy smooth calfskin peep-toe heels.',
      'When dressing for weddings, cocktail evenings, or celebratory occasions, discover crimson patent rhinestone stilettos, mirror-silver stiletto heels, pearl-ivory silk satin bow pumps, champagne crystal-embellished evening pumps, midnight navy strappy sandals, optical PVC flared heels, and dusty blush feather-trimmed ankle-wrap stilettos.',
    ],
    listHeading: 'Featured Heels in the Catalogue (20 Styles)',
    listItems: HEELS_PRODUCTS.map(
      (p) => `${p.name} (${p.category}) — ${p.height}, ${p.material}, ${p.priceDisplay}.`,
    ),
  },
  flats: {
    eyebrow: 'Effortless Silhouettes · 12 Pairs',
    h1: "The Women's Flats Edit",
    paragraphs: [
      'Twelve refined women’s flats rendered in muted editorial neutrals—from glove-soft dusty rose lambskin ballet flats and glossy noir square-toe Mary Jane flats to breathable sheer woven mesh and hand-braided artisanal Kolhapuri leather flats. Each flat is catalogued with sole profile height, material finishes, and sample INR reference pricing for effortless wardrobe pairing.',
      'Classic daytime silhouettes include the Céleste Blush Ballet Flat with its hand-tied grosgrain bow, the sculpted Élodie Noir Square Ballet, the airy Ivory Sheer Mesh Flat trimmed in suede, and the sleek Almond Toe Mesh Sling Flat. For effortless summer dressing and resort afternoons, explore the Paloma Emerald Woven Slide crafted in intrecciato calfskin, the vegetable-tanned Sienna Cognac Leather Slide, the Clara Olive T-Strap Flat with antique brass hardware, and the traditional Aanya Heritage Kolhapuri in braided terracotta and gold leather.',
      'For festive gatherings and evening poise without height, discover the Zoya Midnight Pointed Flat accented with cut crystal, the Champagne Silk Satin Flat embroidered with freshwater pearls, the Meera Pearl Embellished Flat, and the softly draped Rose Satin Ribbon Ballet with wrap-around ankle ties.',
    ],
    listHeading: 'Featured Flats in the Catalogue (12 Styles)',
    listItems: FLATS_PRODUCTS.map(
      (p) => `${p.name} (${p.category}) — ${p.height}, ${p.material}, ${p.priceDisplay}.`,
    ),
  },
  shoes: {
    eyebrow: 'Tailored & Contemporary · 14 Pairs',
    h1: "The Women's Shoes Edit",
    paragraphs: [
      'Fourteen tailored and contemporary women’s shoes pairing minimalist court sneakers with polished leather loafers, Goodyear-welted wingtip oxfords, and plush velvet Mary Janes. Every silhouette balances everyday comfort with crisp editorial proportions, complete with sole height details, leather or suede notes, and sample INR reference pricing.',
      'Our sneaker selection covers the optic-white full-grain calfskin Louisa Crisp Court Sneaker, the muted sage suede Nora Sage Retro Runner, the architectural dusty rose and mocha Mila Chunky Sneaker, the Elevated Cream Platform Sneaker on a cushioned flatform cupsole, the structured Canvas High-Top Trainer, the breathable Airy Sage Mesh Runner, and the laceless Blush Suede Slip-On for travel and errands.',
      'Among tailored classics, explore the hand-sewn Beatrice Bordeaux Penny Loafer, the velvety Giselle Espresso Horsebit with brushed gold hardware, the unlined Cocoa Soft Suede Loafer, the bold Noir Lug-Sole Loafer, the desk-to-dinner Bordeaux Mule Loafer, the burnished cognac Eleanor Oxford brogue, and the romantic crimson silk velvet Claire Mary Jane.',
    ],
    listHeading: 'Featured Shoes & Sneakers in the Catalogue (14 Styles)',
    listItems: SHOES_PRODUCTS.map(
      (p) => `${p.name} (${p.category}) — ${p.height}, ${p.material}, ${p.priceDisplay}.`,
    ),
  },
  boots: {
    eyebrow: 'Seasonal Architecture · 8 Silhouettes',
    h1: "The Women's Boots Edit",
    paragraphs: [
      'Eight seasonal women’s boots crafted in full-grain calfskin, Italian suede, grained leather, and ribbed stretch knit—spanning everyday ankle boots, polished Chelsea boots, structured knee-high silhouettes, Western suede boots, combat lace-ups, chunky platform boots, and sleek sock boots. Each boot includes shaft and heel specifications, material notes, and sample INR reference pricing.',
      'For crisp transitional dressing, our Classic Ankle Boots pair supple chestnut calfskin with a 55mm stacked heel and almond toe, while the jet-black polished Chelsea Boots combine elastic side panels, tonal pull tabs, and a practical 35mm lugged sole. Tall silhouettes include our Knee-High Boots in burnished cognac saddle leather on a 60mm sculpted block heel and statement Over-the-Knee Boots in velvety espresso stretch suede.',
      'Rounding out the seasonal edit are Western Cowboy Boots in sand beige suede with a 50mm angled Cuban heel, lace-up Combat Boots in deep olive grained leather with a 40mm commando tread, Espresso Leather Platform Boots with a 75mm block heel and 25mm platform, and burgundy ribbed stretch-knit Heeled Sock Boots.',
    ],
    listHeading: 'Featured Boots in the Catalogue (8 Styles)',
    listItems: BOOTS_PRODUCTS.map(
      (p) => `${p.name} (${p.category}) — ${p.height}, ${p.material}, ${p.priceDisplay}.`,
    ),
  },
  journal: {
    eyebrow: 'Fashion History · Pillar Feature · 8 min read',
    h1: "The History of High Heels: From Men's Fashion to a Women's Style Icon",
    paragraphs: [
      'Before becoming an unmistakable symbol of femininity, elegance, and confidence, high heels served an entirely different purpose: they were originally designed for men. Tracing centuries of culture, military innovation, royal portraiture, and fashion craft reveals how elevated footwear travelled from Persian battlefields to contemporary runways.',
      'One of the earliest documented uses of heeled footwear dates back to 10th-century Persia, where cavalry riders wore raised leather heels so their boots locked securely into stirrups while shooting bows on horseback. In the late 16th and early 17th centuries, Persian diplomatic trade introduced elevated footwear to European aristocrats, who embraced heels as emblems of power, status, and leisure. King Louis XIV of France famously restricted crimson-dyed heels to his royal court as a visible mark of favour and authority.',
      'Throughout the 17th and 18th centuries, women gradually adopted narrower, more decorative heels finished in silk brocade, metallic embroidery, and sculpted Louis curves, while men’s fashion moved toward flatter, simpler practicality following the French Revolution. In the 19th and 20th centuries, button boots, shorter 1920s hemlines, Art Deco T-strap evening shoes, and mid-century engineering gave birth to the modern stiletto. Today, high heels encompass stilettos, block heels, kitten heels, platforms, wedges, slingbacks, Mary Janes, and sculptural silhouettes celebrated for personal expression and architectural comfort.',
    ],
    listHeading: 'Essay Chapters',
    listItems: [
      '1. Where Did High Heels Originate? (10th-century Persian cavalry stirrup footwear)',
      '2. How Did High Heels Become Popular in Europe? (17th-century aristocratic fashion)',
      '3. Why Did King Louis XIV Make Red Heels Famous? (Royal privilege and crimson court heels)',
      '4. When Did Women Start Wearing High Heels? (Silk brocade, embroidery, and chopines)',
      '5. Why Did Men Stop Wearing High Heels? (Practicality and the French Revolution)',
      '6. The 19th and 20th Centuries: The Rise of Women’s Heels and the Stiletto',
      '7. The Evolution of Different Types of Heels (Stiletto, Block, Kitten, Platform, Wedge, Slingback, Mary Jane & Sculptural)',
      '8. How Are High Heels Worn in Modern Fashion? & 9. From Persian Battlefields to Runways',
    ],
  },
  about: {
    eyebrow: 'The Atelier & Story',
    h1: 'Every Step Has a Style.',
    paragraphs: [
      'THE SOLE EDIT is a curated women’s footwear fashion catalogue created in the spirit of international fashion magazines. Rather than an online storefront, it is a distraction-free visual archive of proportion, colour, material honesty, and quiet luxury across 20 heels, 12 flats, 14 shoes and sneakers, 8 boots, and 7 curated occasion edits.',
      'Every silhouette is selected across three editorial standards: Architectural Balance (evaluating heel pitch, cushioned arch geometry, and poised posture across 35mm kitten heels to 110mm platforms), Material Honesty (spotlighting full-grain calfskin, brushed Italian suede, hand-braided Kolhapuri leather, silk satin, velvet, and breathable woven mesh), and Magazine Curation (presenting every pair with sample INR reference pricing and clean styling notes without carts or pop-ups).',
      'Our Atelier Care Notes explain how to preserve smooth and patent leather with cedar shoe trees, brush suede and velvet gently with a crepe brush, spot-clean woven mesh and satin in shade, and replace worn stiletto heel tips early. Below, our Women’s Size Guide converts EU 36–41 across UK / IND (3–8), US (5.5–10.5), and foot length (22.8–26.0 cm), recommending sizing up half a size for narrow pointed-toe stilettos and slingbacks.',
    ],
    listHeading: 'Women’s Size Guide & Care Highlights',
    listItems: [
      'EU 36 — UK/IND 3 · US 5.5 · Foot length 22.8 cm',
      'EU 37 — UK/IND 4 · US 6.5 · Foot length 23.5 cm',
      'EU 38 — UK/IND 5 · US 7.5 · Foot length 24.1 cm',
      'EU 39 — UK/IND 6 · US 8.5 · Foot length 24.8 cm',
      'EU 40 — UK/IND 7 · US 9.5 · Foot length 25.4 cm',
      'EU 41 — UK/IND 8 · US 10.5 · Foot length 26.0 cm',
    ],
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_ORIGIN}${path}`;
}

function buildProductItemList(
  name: string,
  description: string,
  path: string,
  products: ProductItem[],
) {
  const pageUrl = `${SITE_ORIGIN}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    description,
    url: pageUrl,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      description: `${product.category} — ${product.material}, ${product.height}. ${product.description}`,
      image: absoluteUrl(product.image),
      url: `${pageUrl}?category=${encodeURIComponent(product.category)}`,
    })),
  };
}

export function buildRouteJsonLd(
  seo: RouteSeoMeta,
): Array<{ id: string; data: Record<string, unknown> }> {
  const canonicalUrl = `${SITE_ORIGIN}${seo.path}`;
  const ogImageUrl = absoluteUrl(seo.ogImagePath);
  const blocks: Array<{ id: string; data: Record<string, unknown> }> = [];

  if (seo.page === 'journal') {
    blocks.push({
      id: 'journal-article-jsonld',
      data: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: "The History of High Heels: From Men's Fashion to a Women's Style Icon",
        description: seo.description,
        keywords: seo.keywords,
        image: ogImageUrl,
        datePublished: JOURNAL_DATE_PUBLISHED,
        dateModified: JOURNAL_DATE_MODIFIED,
        author: { '@type': 'Organization', name: 'THE SOLE EDIT', url: `${SITE_ORIGIN}/` },
        publisher: { '@type': 'Organization', name: 'THE SOLE EDIT', url: `${SITE_ORIGIN}/` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      },
    });
  }

  if (seo.page === 'collections') {
    blocks.push({
      id: 'itemlist-jsonld',
      data: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Curated Footwear Collections',
        description: seo.description,
        url: canonicalUrl,
        numberOfItems: COLLECTIONS_DATA.length,
        itemListElement: COLLECTIONS_DATA.map((col, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: col.name,
          description: `${col.subtitle}. ${col.description}`,
          image: absoluteUrl(col.image),
          url: `${SITE_ORIGIN}${col.targetPage === 'flats' ? '/collections/flats' : col.targetPage === 'shoes' ? '/collections/shoes' : col.targetPage === 'boots' ? '/collections/boots' : '/collections/heels'}`,
        })),
      },
    });
  } else if (seo.page === 'heels') {
    blocks.push({
      id: 'itemlist-jsonld',
      data: buildProductItemList("The Women's Heels Edit", seo.description, seo.path, HEELS_PRODUCTS),
    });
  } else if (seo.page === 'flats') {
    blocks.push({
      id: 'itemlist-jsonld',
      data: buildProductItemList("The Women's Flats Edit", seo.description, seo.path, FLATS_PRODUCTS),
    });
  } else if (seo.page === 'shoes') {
    blocks.push({
      id: 'itemlist-jsonld',
      data: buildProductItemList("The Women's Shoes Edit", seo.description, seo.path, SHOES_PRODUCTS),
    });
  } else if (seo.page === 'boots') {
    blocks.push({
      id: 'itemlist-jsonld',
      data: buildProductItemList("The Women's Boots Edit", seo.description, seo.path, BOOTS_PRODUCTS),
    });
  }

  if (seo.page !== 'home') {
    const crumbs: Array<{ name: string; item: string }> = [
      { name: 'Home', item: `${SITE_ORIGIN}/` },
    ];
    if (
      seo.page === 'heels' ||
      seo.page === 'flats' ||
      seo.page === 'shoes' ||
      seo.page === 'boots'
    ) {
      crumbs.push({ name: 'Collections', item: `${SITE_ORIGIN}/collections` });
    }
    crumbs.push({
      name:
        seo.page === 'journal'
          ? 'History of High Heels'
          : seo.page === 'about'
            ? 'About & Size Guide'
            : seo.page.charAt(0).toUpperCase() + seo.page.slice(1),
      item: canonicalUrl,
    });

    blocks.push({
      id: 'breadcrumb-jsonld',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    });
  }

  return blocks;
}

export function buildFallbackRootHtml(seo: RouteSeoMeta): string {
  const content = ROUTE_FALLBACK[seo.page];
  const navLinks = NAV_LINKS.map(
    (link) =>
      `<a href="${escapeHtml(link.href)}"${link.page === seo.page ? ' aria-current="page"' : ''}>${escapeHtml(link.label)}</a>`,
  ).join('\n          ');

  const paragraphsHtml = content.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n        ');

  const listHtml =
    content.listItems && content.listItems.length > 0
      ? `
        <section>
          ${content.listHeading ? `<h2>${escapeHtml(content.listHeading)}</h2>` : ''}
          <ul>
            ${content.listItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n            ')}
          </ul>
        </section>`
      : '';

  return `<div class="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <header>
        <a href="/">THE SOLE EDIT</a>
        <nav aria-label="Primary navigation">
          ${navLinks}
        </nav>
      </header>
      <main>
        <article>
          <p>${escapeHtml(content.eyebrow)}</p>
          <h1>${escapeHtml(content.h1)}</h1>
          ${paragraphsHtml}${listHtml}
        </article>
      </main>
      <footer>
        <p>THE SOLE EDIT — Every Step Has a Style. Editorial women’s footwear catalogue &amp; lookbook.</p>
        <nav aria-label="Footer navigation">
          ${navLinks}
        </nav>
      </footer>
    </div>`;
}

export { ROUTE_SEO_LIST };

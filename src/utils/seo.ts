import { buildRouteJsonLd } from '../data/prerenderSeo';
import { PAGE_SEO, SITE_ORIGIN } from '../data/routeSeo';
import type { PageId } from '../data/types';

const MANAGED_JSONLD_IDS = [
  'journal-article-jsonld',
  'itemlist-jsonld',
  'breadcrumb-jsonld',
] as const;

export function getCanonicalUrl(path: string): string {
  return `${SITE_ORIGIN}${path}`;
}

function setMetaTag(attribute: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = document.head.querySelectorAll<HTMLMetaElement>(selector);
  let tag = existing[0];
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
  tag.setAttribute('content', content);
}

function setSingleCanonical(href: string): void {
  const existing = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
  let canonical = existing[0];
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
  canonical.setAttribute('href', href);
}

export function applyDocumentSeo(page: PageId): void {
  const seo = PAGE_SEO[page];
  const canonicalUrl = getCanonicalUrl(seo.path);
  const absoluteOgImage = seo.ogImagePath.startsWith('/')
    ? `${SITE_ORIGIN}${seo.ogImagePath}`
    : seo.ogImagePath;

  document.title = seo.title;

  setSingleCanonical(canonicalUrl);
  setMetaTag('name', 'description', seo.description);
  setMetaTag('name', 'keywords', seo.keywords);

  setMetaTag('property', 'og:type', seo.ogType);
  setMetaTag('property', 'og:title', seo.title);
  setMetaTag('property', 'og:description', seo.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', absoluteOgImage);
  setMetaTag('property', 'og:image:alt', seo.ogImageAlt);

  setMetaTag('name', 'twitter:title', seo.title);
  setMetaTag('name', 'twitter:description', seo.description);
  setMetaTag('name', 'twitter:image', absoluteOgImage);

  const desiredBlocks = buildRouteJsonLd(seo);
  const desiredIds = new Set(desiredBlocks.map((b) => b.id));

  for (const id of MANAGED_JSONLD_IDS) {
    if (!desiredIds.has(id)) {
      document.getElementById(id)?.remove();
    }
  }

  for (const block of desiredBlocks) {
    let script = document.getElementById(block.id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = block.id;
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(block.data);
  }
}

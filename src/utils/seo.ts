import { PAGE_SEO, SITE_ORIGIN } from '../data/routeSeo';
import type { PageId } from '../data/types';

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

  const existingArticleLd = document.getElementById('journal-article-jsonld');
  if (page === 'journal') {
    const script = existingArticleLd || document.createElement('script');
    script.id = 'journal-article-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: "The History of High Heels: From Men's Fashion to a Women's Style Icon",
      description: seo.description,
      keywords: seo.keywords,
      image: absoluteOgImage,
      author: { '@type': 'Organization', name: 'THE SOLE EDIT' },
      publisher: { '@type': 'Organization', name: 'THE SOLE EDIT' },
      mainEntityOfPage: canonicalUrl,
    });
    if (!existingArticleLd) {
      document.head.appendChild(script);
    }
  } else if (existingArticleLd) {
    existingArticleLd.remove();
  }

  const existingBreadcrumbLd = document.getElementById('breadcrumb-jsonld');
  if (page !== 'home') {
    const crumbs: Array<{ name: string; item: string }> = [
      { name: 'Home', item: `${SITE_ORIGIN}/` },
    ];
    if (page === 'heels' || page === 'flats' || page === 'shoes' || page === 'boots') {
      crumbs.push({ name: 'Collections', item: `${SITE_ORIGIN}/collections` });
    }
    crumbs.push({
      name:
        page === 'journal'
          ? 'History of High Heels'
          : page === 'about'
            ? 'About & Size Guide'
            : page.charAt(0).toUpperCase() + page.slice(1),
      item: canonicalUrl,
    });

    const script = existingBreadcrumbLd || document.createElement('script');
    script.id = 'breadcrumb-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });
    if (!existingBreadcrumbLd) {
      document.head.appendChild(script);
    }
  } else if (existingBreadcrumbLd) {
    existingBreadcrumbLd.remove();
  }
}

import type { PageId, RouteState } from '../data/types';

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  heels: '/collections/heels',
  flats: '/collections/flats',
  shoes: '/collections/shoes',
  boots: '/collections/boots',
  collections: '/collections',
  journal: '/journal/history-of-high-heels',
  about: '/about',
};

const PATH_TO_PAGE: Record<string, PageId> = {
  '/': 'home',
  '/collections/heels': 'heels',
  '/heels': 'heels',
  '/collections/flats': 'flats',
  '/flats': 'flats',
  '/collections/shoes': 'shoes',
  '/shoes': 'shoes',
  '/collections/boots': 'boots',
  '/boots': 'boots',
  '/collections': 'collections',
  '/journal': 'journal',
  '/journal/history-of-high-heels': 'journal',
  '/about': 'about',
};

export function buildPath(route: RouteState): string {
  const base = PAGE_PATHS[route.page];
  const params = new URLSearchParams();
  if (route.category) params.set('category', route.category);
  if (route.query) params.set('q', route.query);
  const queryString = params.toString();
  const withQuery = queryString ? `${base}?${queryString}` : base;
  return route.anchor ? `${withQuery}#${route.anchor}` : withQuery;
}

export function parseLocation(pathname: string, search: string, hash: string): RouteState {
  // Support legacy hash-based links such as #/heels?category=...
  if (hash.startsWith('#/')) {
    const cleaned = hash.slice(1);
    const [pathAndQuery, anchor] = cleaned.split('#');
    const [rawPath, rawQuery] = pathAndQuery.split('?');
    const normalizedPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '').toLowerCase();
    const page = PATH_TO_PAGE[normalizedPath] ?? 'home';
    const params = new URLSearchParams(rawQuery || '');
    return {
      page,
      category: params.get('category') || undefined,
      query: params.get('q') || undefined,
      anchor: anchor || undefined,
    };
  }

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '').toLowerCase();
  const page = PATH_TO_PAGE[normalizedPath] ?? 'home';
  const params = new URLSearchParams(search || '');
  const anchor = hash ? hash.replace(/^#/, '') : undefined;

  return {
    page,
    category: params.get('category') || undefined,
    query: params.get('q') || undefined,
    anchor: anchor || undefined,
  };
}

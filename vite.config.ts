import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {ROUTE_SEO_LIST, SITE_ORIGIN} from './src/data/routeSeo';
import {buildFallbackRootHtml, buildRouteJsonLd} from './src/data/prerenderSeo';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaTag(
  html: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
): string {
  const escaped = escapeHtmlAttr(content);
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${key}"\\s+content="[\\s\\S]*?"\\s*/?>`,
    'i',
  );
  const replacement = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return pattern.test(html)
    ? html.replace(pattern, replacement)
    : html.replace('</head>', `    ${replacement}\n  </head>`);
}

function injectRouteSeo(
  baseHtml: string,
  seo: (typeof ROUTE_SEO_LIST)[number],
): string {
  const canonicalUrl = `${SITE_ORIGIN}${seo.path}`;
  const ogImageUrl = seo.ogImagePath.startsWith('/')
    ? `${SITE_ORIGIN}${seo.ogImagePath}`
    : seo.ogImagePath;

  let html = baseHtml.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/gi,
    '',
  );
  html = html.replace(
    /<script\s+id="(?:journal-article-jsonld|itemlist-jsonld|breadcrumb-jsonld)"[^>]*>[\s\S]*?<\/script>\s*/gi,
    '',
  );
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
  );
  html = html.replace(
    '    <!-- OpenGraph Social Metadata',
    `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />\n\n    <!-- OpenGraph Social Metadata`,
  );

  html = replaceMetaTag(html, 'name', 'description', seo.description);
  html = replaceMetaTag(html, 'name', 'keywords', seo.keywords);
  html = replaceMetaTag(html, 'property', 'og:type', seo.ogType);
  html = replaceMetaTag(html, 'property', 'og:title', seo.title);
  html = replaceMetaTag(html, 'property', 'og:description', seo.description);
  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaTag(html, 'property', 'og:image', ogImageUrl);
  html = replaceMetaTag(html, 'property', 'og:image:alt', seo.ogImageAlt);
  html = replaceMetaTag(html, 'name', 'twitter:title', seo.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', seo.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', ogImageUrl);

  const jsonLdScripts = buildRouteJsonLd(seo)
    .map(
      (block) =>
        `    <script id="${block.id}" type="application/ld+json">${JSON.stringify(block.data).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n');
  if (jsonLdScripts) {
    html = html.replace('  </head>', `${jsonLdScripts}\n  </head>`);
  }

  const fallbackHtml = buildFallbackRootHtml(seo);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${fallbackHtml}</div>`,
  );

  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'prerender-route-seo-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseHtmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(baseHtmlPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');
          for (const seo of ROUTE_SEO_LIST) {
            const routeHtml = injectRouteSeo(baseHtml, seo);
            const targetPath =
              seo.path === '/'
                ? baseHtmlPath
                : path.join(distDir, seo.path.replace(/^\/+/, ''), 'index.html');
            fs.mkdirSync(path.dirname(targetPath), {recursive: true});
            fs.writeFileSync(targetPath, routeHtml, 'utf-8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

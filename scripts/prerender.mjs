import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';

const outDir = 'dist';
const template = await readFile(join(outDir, 'index.html'), 'utf8');
const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

const escapeHtml = (value) => value.replace(/[&<">]/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
}[char]));

try {
  const { renderPages } = await server.ssrLoadModule('/src/entry-server.tsx');
  const pages = renderPages();
  const canonicalUrls = pages.flatMap((page) => page.canonical ? [page.canonical] : []);
  const shareImage = new URL('social-card.png', canonicalUrls[0]).href;

  for (const page of pages) {
    const title = escapeHtml(page.title);
    const description = escapeHtml(page.description);
    const head = page.canonical ? [
      `<link rel="canonical" href="${escapeHtml(page.canonical)}">`,
      '<meta property="og:type" content="website">',
      `<meta property="og:url" content="${escapeHtml(page.canonical)}">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${description}">`,
      `<meta property="og:image" content="${escapeHtml(shareImage)}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="Mohamed Ayman Ouchker · Robotics &amp; AI Engineering Portfolio">',
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:title" content="${title}">`,
      `<meta name="twitter:description" content="${description}">`,
      `<meta name="twitter:image" content="${escapeHtml(shareImage)}">`,
      '<meta name="twitter:image:alt" content="Mohamed Ayman Ouchker · Robotics &amp; AI Engineering Portfolio">',
    ] : ['<meta name="robots" content="noindex">'];
    if (page.schema) {
      const jsonLd = JSON.stringify(page.schema).replace(/</g, '\\u003c');
      head.push(`<script type="application/ld+json">${jsonLd}</script>`);
    }

    const htmlTemplate = page.interactive ? template : template
      .replace(/\s*<script\b(?=[^>]*\btype="module")[^>]*><\/script>/g, '')
      .replace(/\s*<link\b(?=[^>]*\brel="modulepreload")[^>]*>/g, '');
    const html = htmlTemplate
      .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
      .replace('<!--PAGE_METADATA-->', () => [
        `<meta name="description" content="${description}">`, ...head,
      ].join('\n    '))
      .replace('<div id="root"></div>', () => `<div id="root">${page.body}</div>`);
    if (html === htmlTemplate || !html.includes(page.body) || html.includes('<!--PAGE_METADATA-->')) {
      throw new Error(`Could not insert prerendered HTML for ${page.path || '/'}`);
    }

    const target = join(outDir, page.canonical ? join(page.path, 'index.html') : page.path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html);
    process.stdout.write(`Prerendered ${target}\n`);
  }

  const urls = canonicalUrls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`);
  await writeFile(join(outDir, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, '</urlset>', '',
  ].join('\n'));
} finally {
  await server.close();
}

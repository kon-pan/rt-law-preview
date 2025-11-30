import fs from 'fs';
import path from 'path';

export default function pictureTransform() {
  return {
    name: 'final-picture-transform',
    apply: 'build',

    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');

      console.log('📦 Running final picture transform…');
      console.log('📁 Looking in:', distDir);

      if (!fs.existsSync(distDir)) {
        console.log('❌ dist folder not found!');
        return;
      }

      const htmlFiles = [];

      // Crawl dist and collect HTML files
      crawl(distDir, htmlFiles);

      console.log('📄 HTML files found:', htmlFiles.length);

      if (htmlFiles.length === 0) {
        console.log('❌ No HTML found in dist – aborting transform.');
        return;
      }

      // Process files
      for (const file of htmlFiles) {
        processHtml(file);
      }
    },
  };
}

// Recursively find HTML files
function crawl(dir, list) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);

    if (stat.isDirectory()) {
      crawl(full, list);
    } else if (item.endsWith('.html')) {
      console.log('📄 Found HTML:', full);
      list.push(full);
    }
  }
}

function processHtml(filePath) {
  let html = fs.readFileSync(filePath, 'utf-8');

  const regex =
    /<img\b([^>]*?)src=["'](\/assets\/[^"']+\.(?:png|jpe?g))["']([^>]*)>/gi;

  const matches = [...html.matchAll(regex)];

  console.log(`🔍 Processing: ${filePath} → matches: ${matches.length}`);

  if (matches.length === 0) return;

  html = html.replace(regex, (match, before, src, after) => {
    const webp = `${src}.webp`;

    return `
<picture>
  <source srcset="${webp}" type="image/webp">
  <img ${before}src="${src}"${after}>
</picture>`;
  });

  fs.writeFileSync(filePath, html, 'utf-8');

  console.log(`✔ Updated ${filePath}`);
}

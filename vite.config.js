// vite.config.js
import { defineConfig } from 'vite';
import path from 'path';
import { globSync } from 'glob';
import htmlInject from 'vite-plugin-html-inject';
import viteImagemin from '@vheemstra/vite-plugin-imagemin';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminWebp from 'imagemin-webp';

import pictureTransform from './plugins/vite-picture-transform.js';

export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },

  plugins: [
    // 1) Inject partials FIRST
    htmlInject(),

    // 2) Create <picture> tags from final HTML
    pictureTransform(),

    // 3) Optimize & generate WebP
    viteImagemin({
      plugins: {
        jpg: imageminMozjpeg({ quality: 80 }),
        jpeg: imageminMozjpeg({ quality: 80 }),
      },
      makeWebp: {
        plugins: {
          jpg: imageminWebp({ quality: 80 }),
          jpeg: imageminWebp({ quality: 80 }),
        },
        rename: (output) => output.replace(/\.jpg\.webp$/, '.webp'),
      },
    }),
  ],

  server: {
    open: '/en/',
  },

  build: {
    outDir: 'dist',
    rollupOptions: {
      input: Object.fromEntries(
        globSync(['index.html', 'en/*.html', 'gr/*.html', 'fr/*.html']).map(
          (file) => [file.replace(/\.html$/, ''), path.resolve(__dirname, file)]
        )
      ),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `$vite-env: "${process.env.NODE_ENV}";`,
      },
    },
  },
});

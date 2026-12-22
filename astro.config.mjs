// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático: cada página se exporta como carpeta (/casos/vsr/index.html)
// y las URLs terminan en "/", así las imágenes relativas (img/...) siguen funcionando.
export default defineConfig({
  site: 'https://martingioia.vercel.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
});

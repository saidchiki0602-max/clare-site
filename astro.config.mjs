import { defineConfig } from 'astro/config';
// PUBLIC_PREVIEW=1 : build « aperçu » en fichiers plats (guides/planifier-sa-semaine.html…) pour relecture hors ligne ; sinon dossiers propres (/guides/planifier-sa-semaine/).
const preview = process.env.PUBLIC_PREVIEW === '1';
export default defineConfig({
  site: 'https://clareapp.fr',
  output: 'static',
  build: { inlineStylesheets: 'always', format: preview ? 'file' : 'directory', assets: 'assets' },
  compressHTML: true,
});

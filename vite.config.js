import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pages } from './src/data/pages.js'

// GitHub Pages serve solo file che esistono. Per ogni pagina a parte, una copia di index.html con titolo e meta suoi:
// li leggono WhatsApp, LinkedIn e i motori di ricerca. 404.html è la home: ci arrivano gli indirizzi sbagliati.
const pageFiles = {
  name: 'page-files',
  enforce: 'post', // dopo Vite, quando index.html è pronto
  generateBundle(_, bundle) {
    const home = bundle['index.html'].source
    const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
    emit('404.html', home)

    for (const [path, { title, ...meta }] of Object.entries(pages)) {
      let html = home.replace(/<title>.*?</, () => `<title>${title}<`)
      for (const [key, value] of Object.entries({ ...meta, 'og:url': `https://gabrieletomasso.it${path}` })) {
        const tag = new RegExp(`(<meta (?:name|property)="${key.replace('og:', '(?:og|twitter):')}" content=")[^"]*`, 'g')
        if (!html.match(tag)) this.error(`index.html non ha più il meta ${key}: l'anteprima di ${path} sarebbe sbagliata`)
        html = html.replace(tag, (_, start) => start + value.replaceAll('"', '&quot;'))
      }
      emit(`${path.slice(1)}.html`, html)
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  // honor a PORT assigned by tooling (e.g. preview autoPort); default otherwise
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    pageFiles,
  ],
})

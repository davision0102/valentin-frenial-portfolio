/**
 * Après le build : une vraie page HTML par adresse du site, pour que GitHub
 * Pages réponde « 200 OK » (et non « 404 ») sur /a-propos, /projets et
 * chaque projet. Le routeur prend ensuite le relais dans le navigateur.
 * Écrit aussi sitemap.xml pour les moteurs de recherche, et 404.html pour
 * les adresses inconnues.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const SITE = 'https://valenteint.fr'
const dist = 'dist'
const html = readFileSync(join(dist, 'index.html'), 'utf8')

// Les projets sont listés dans src/config/projects.ts (un `slug` chacun).
const projects = readFileSync('src/config/projects.ts', 'utf8')
const slugs = [...projects.matchAll(/slug: '([^']+)'/g)].map((m) => m[1])
if (slugs.length === 0) throw new Error('Aucun projet trouvé dans projects.ts')

const routes = ['a-propos', 'projets', ...slugs.map((s) => `projets/${s}`)]

function write(file, content) {
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), content)
}

for (const route of routes) write(`${route}.html`, html)
// /projets/ (avec barre finale) quand GitHub Pages redirige vers le dossier.
write('projets/index.html', html)
write('404.html', html)

const urls = ['', ...routes]
  .map((route) => `  <url><loc>${SITE}/${route}</loc></url>`)
  .join('\n')
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

console.log(`pages : ${routes.length} adresses + sitemap.xml + 404.html`)

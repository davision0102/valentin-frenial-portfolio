import { describe, expect, it } from 'vitest'
import { fr } from '@/i18n/fr'
import { getProjectMedia, projectMedia } from './projects'

/**
 * Les textes des projets (fr.ts) et leurs images (projects.ts) vivent dans
 * deux fichiers : ces tests vérifient qu'ils restent d'accord.
 */
describe('projets', () => {
  it('chaque projet a ses images, une légende par image', () => {
    for (const project of fr.projects) {
      const media = getProjectMedia(project.slug)
      expect(media, `images manquantes pour ${project.slug}`).toBeDefined()
      expect(
        project.gallery.length,
        `légendes de ${project.slug} : une par image`,
      ).toBe(media!.images.length)
    }
  })

  it('aucune image sans projet, aucun projet en double', () => {
    const slugs = fr.projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const media of projectMedia) {
      expect(slugs, `images sans texte : ${media.slug}`).toContain(media.slug)
    }
  })

  it('chaque fichier image existe dans public/images', () => {
    // Liste des fichiers présents, fournie par Vite (sans les charger).
    const files = Object.keys(import.meta.glob('/public/images/*')).map(
      (path) => path.split('/').pop(),
    )
    for (const media of projectMedia) {
      for (const image of media.images) {
        expect(files, `fichier manquant : ${image.file}`).toContain(image.file)
      }
    }
  })
})

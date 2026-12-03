import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { imageUrl } from '@/config/projects'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useI18n } from '@/i18n/context'
import { displayTitle } from '@/lib/ui'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/a-propos')({
  component: AboutPage,
})

/**
 * Les 5 photos perso, de gauche à droite, chacune avec sa légende (`photos`
 * dans fr.ts, dans le même ordre) : sport, voyage, livres, arts, Paris.
 */
const photos = [
  'a-propos-sport.jpg',
  'a-propos-voyage.jpg',
  'a-propos-livres.jpg',
  'a-propos-arts.jpg',
  'a-propos-paris.jpg',
]

/** Au repos : inclinaison de chaque carte (elles se chevauchent en éventail). */
const tilts = ['-8deg', '-4deg', '0deg', '4deg', '8deg']

/**
 * Page À propos : une petite photo ronde, le titre, puis 5 photos perso.
 * Sur ordinateur, elles sont en éventail ; au premier passage de la souris
 * elles s'alignent et restent alignées, et la légende d'une photo apparaît
 * par-dessus quand on la survole. Sur téléphone, un carrousel avec les
 * légendes sous les photos.
 */
function AboutPage() {
  const { t } = useI18n()
  const a = t.aboutPage
  useDocumentTitle(t.nav.about)
  // Une fois alignées, les photos ne reviennent plus en éventail.
  const [aligned, setAligned] = useState(false)
  const align = () => setAligned(true)

  return (
    <article className="mx-auto max-w-7xl overflow-hidden px-5 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-16">
      <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <img
          src={`${import.meta.env.BASE_URL}valentin.png`}
          alt={t.home.hero.photoAlt}
          width={144}
          height={144}
          className="size-28 rounded-full sm:size-36"
        />
        <h1 className={`${displayTitle} mt-10`}>{a.title}</h1>
      </header>

      {/* Grand écran : 5 cartes inclinées qui se chevauchent. */}
      <ul
        aria-label={a.photosAlt}
        onPointerEnter={align}
        onFocus={align}
        className="mt-24 hidden justify-center gap-4 pb-4 xl:flex"
      >
        {photos.map((file, i) => (
          <li
            key={file}
            tabIndex={0}
            style={
              {
                // Au repos, chaque carte glisse vers le centre et s'incline.
                '--decalage': `calc(${2 - i} * 0.6 * (100% + 1rem))`,
                '--angle': tilts[i],
                zIndex: i,
              } as React.CSSProperties
            }
            className={cn(
              'group/carte w-[min(15rem,calc((100%-4rem)/5))] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] focus-visible:outline-none motion-reduce:transition-none',
              !aligned &&
                '[transform:translateX(var(--decalage))_rotate(var(--angle))]',
            )}
          >
            <figure className="relative overflow-hidden rounded-2xl shadow-xl shadow-foreground/15 transition-[translate] duration-300 ease-out group-hover/carte:-translate-y-1.5 group-focus-visible/carte:-translate-y-1.5">
              <img
                src={imageUrl(file)}
                alt={a.photos[i].alt}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
              {/* La légende n'apparaît que sur la photo survolée, par-dessus,
                  sur un voile bleu nuit. */}
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-foreground/85 p-4 text-background opacity-0 transition-opacity duration-300 group-hover/carte:opacity-100 group-focus-visible/carte:opacity-100">
                <span className="font-semibold">{a.photos[i].title}</span>
                <span className="mt-2 text-xs leading-relaxed text-background/80">
                  {a.photos[i].text}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* Téléphone, tablette et petit ordinateur : les photos en carrousel qu'on fait glisser
          au doigt, d'un bord à l'autre de l'écran, légendes visibles. */}
      <ul
        aria-label={a.photosAlt}
        className="-mx-5 mt-16 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-16 lg:scroll-px-16 lg:px-16 xl:hidden [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((file, i) => (
          <li
            key={file}
            className="w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-[28%]"
          >
            <img
              src={imageUrl(file)}
              alt={a.photos[i].alt}
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
            <p className="mt-3 font-semibold">{a.photos[i].title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {a.photos[i].text}
            </p>
          </li>
        ))}
      </ul>
    </article>
  )
}

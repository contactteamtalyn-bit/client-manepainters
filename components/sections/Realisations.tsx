import { SmartImage } from '@/components/ui/SmartImage'
import { Reveal } from '@/components/ui/Reveal'
import { DemoCTA } from '@/components/DemoModal'
import { cn } from '@/lib/utils'

const shots = [
  { src: 'r-01', ratio: 'aspect-[3/4]' },
  { src: 'r-02', ratio: 'aspect-[4/5]' },
  { src: 'r-03', ratio: 'aspect-square' },
  { src: 'r-04', ratio: 'aspect-[3/4]' },
  { src: 'r-05', ratio: 'aspect-[4/5]' },
  { src: 'r-06', ratio: 'aspect-[3/4]' },
]

export function Realisations() {
  return (
    <section id="realisations" className="bg-studio py-24 md:py-32">
      <div className="wrap">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-pinceau">— Nos créations</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] text-encre" style={{ fontSize: 'clamp(2.6rem,5vw,4.2rem)' }}>
              La galerie
              <br />
              <span className="text-pinceau">des Painters.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 font-serif text-[18px] italic text-ardoise">
              Balayages, colorations, coupes à sec. La preuve par les cheveux.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-14">
          <div className="columns-2 gap-2 md:columns-3">
            {shots.map((s) => (
              <div key={s.src} className="group relative mb-2 break-inside-avoid overflow-hidden">
                <div className={cn('relative w-full', s.ratio)}>
                  <SmartImage
                    src={`/images/realisations/${s.src}.jpg`}
                    alt="Réalisation — The Mane Painters, Châtelet"
                    fill
                    sizes="(max-width:768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-end bg-encre/0 p-4 transition-colors duration-300 group-hover:bg-encre/30">
                  <span className="font-display text-[11px] uppercase tracking-wide text-studio opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    The Mane Painters · Châtelet
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-12 text-center">
          <DemoCTA
            ariaLabel="Voir toute la galerie"
            className="link-underline font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-pinceau"
          >
            Voir toute la galerie →
          </DemoCTA>
        </Reveal>
      </div>
    </section>
  )
}

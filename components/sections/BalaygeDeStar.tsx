import { SmartImage } from '@/components/ui/SmartImage'
import { Reveal } from '@/components/ui/Reveal'
import { PaintBlob } from '@/components/ui/PaintBlob'
import { cn } from '@/lib/utils'

const shots = [
  { src: 'b-01', ratio: 'aspect-[3/4]' },
  { src: 'b-02', ratio: 'aspect-[4/5]' },
  { src: 'b-03', ratio: 'aspect-[3/4]' },
  { src: 'b-04', ratio: 'aspect-[4/5]' },
  { src: 'b-05', ratio: 'aspect-[3/4]' },
  { src: 'b-06', ratio: 'aspect-square' },
]

const tarifs = [
  { l: 'Courts', p: '135€' },
  { l: 'Mi-longs', p: '165€' },
  { l: 'Longs', p: '195€' },
  { l: 'Extra-longs', p: '220€' },
]

export function BalaygeDeStar() {
  return (
    <section id="balayage" className="relative overflow-hidden bg-studio py-24 md:py-32">
      <PaintBlob color="#C4903E" opacity={0.04} variant={3} className="pointer-events-none absolute -right-32 top-20 h-[40vw] w-[40vw] animate-blob-float-slow" />

      <div className="wrap relative z-10">
        {/* Intro large */}
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow text-pinceau">— Notre signature</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] text-encre" style={{ fontSize: 'clamp(2.6rem,6.5vw,5rem)' }}>
              <span className="paint-stroke inline-block">Balayage</span>
              <br />
              <span className="paint-stroke inline-block text-pinceau">de Star.</span>
            </h2>
          </Reveal>
          <Reveal delay={130}>
            <p className="mx-auto mt-7 max-w-[600px] font-serif text-[22px] italic leading-relaxed text-taupe">
              Un shoot de lumière. Des mois de résultats. L&apos;impression de revenir de Punta Cana.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Citation pleine largeur sur encre */}
      <div className="relative z-10 my-20 bg-encre py-20 text-center md:my-24">
        <div className="wrap">
          <Reveal>
            <p className="mx-auto max-w-3xl font-serif italic text-studio" style={{ fontSize: 'clamp(1.6rem,3vw,2.7rem)', lineHeight: 1.3 }}>
              «&nbsp;Mais où avez-vous trouvé
              <br />
              <em className="text-pinceau">tout ce soleil&nbsp;?&nbsp;»</em>
            </p>
            <p className="mt-8 font-display text-[12px] uppercase tracking-[0.18em] text-pinceau">
              — Ce que vos amis vont vous demander.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="wrap relative z-10">
        {/* Galerie résultats */}
        <Reveal>
          <div className="columns-2 gap-2 md:columns-3">
            {shots.map((s) => (
              <div key={s.src} className="group relative mb-2 break-inside-avoid overflow-hidden">
                <div className={cn('relative w-full', s.ratio)}>
                  <SmartImage
                    src={`/images/realisations/${s.src}.jpg`}
                    alt="Balayage de Star — The Mane Painters"
                    fill
                    sizes="(max-width:768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-end bg-encre/0 p-4 transition-colors duration-300 group-hover:bg-encre/30">
                  <span className="font-display text-[11px] uppercase tracking-wide text-studio opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Balayage de Star · The Mane Painters
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Tarifs */}
        <Reveal delay={80} className="mt-12">
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-encre/10 bg-encre/10 md:grid-cols-4">
            {tarifs.map((t) => (
              <div key={t.l} className="bg-studio px-6 py-7 text-center">
                <p className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-ardoise">{t.l}</p>
                <p className="mt-2 font-display text-[26px] font-extrabold text-pinceau">{t.p}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center font-serif text-[15px] italic text-ardoise">
            Patine et brushing compris. Un résultat qui tient des mois.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

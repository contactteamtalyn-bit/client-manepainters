import { SmartImage } from '@/components/ui/SmartImage'
import { Reveal } from '@/components/ui/Reveal'

export function LeSalon() {
  return (
    <section id="salon" className="bg-studio py-24 md:py-32">
      <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow text-pinceau">— Le salon</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] text-encre" style={{ fontSize: 'clamp(2.6rem,5vw,4.2rem)' }}>
              Châtelet.
              <br />
              <span className="text-pinceau">Paris 1er.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 font-serif text-[18px] leading-[1.75] text-encre/80">
              Bd de Sébastopol. À deux pas de Châtelet, au cœur du premier arrondissement. The Mane Painters a
              créé ici un espace mixte où tout le monde est bienvenu — et où personne ne repart déçu.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 font-serif text-[18px] leading-[1.75] text-encre/80">
              Sofiane et Philippe ont fait du salon leur atelier. Chaque jour jusqu&apos;à 20h30, du lundi au
              samedi, ils peignent. Ta crinière est leur toile. Et tu peux faire confiance aux artistes.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden bg-taupe/20">
              <SmartImage src="/images/salon/salon-01.jpg" alt="L'atelier The Mane Painters — vue générale" fill sizes="(max-width:768px) 100vw, 45vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden bg-taupe/20">
              <SmartImage src="/images/salon/salon-02.jpg" alt="Détail du salon — The Mane Painters" fill sizes="(max-width:768px) 50vw, 22vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden bg-taupe/20">
              <SmartImage src="/images/salon/salon-03.jpg" alt="Ambiance du salon — The Mane Painters" fill sizes="(max-width:768px) 50vw, 22vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { Reveal } from '@/components/ui/Reveal'
import { PaintBlob } from '@/components/ui/PaintBlob'
import { DemoCTA } from '@/components/DemoModal'

export function BookingCTA() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-encre py-24 text-center">
      <PaintBlob color="#C4903E" opacity={0.06} variant={0} className="pointer-events-none absolute -left-20 top-10 h-[34vw] w-[34vw] animate-blob-float" />
      <PaintBlob color="#C8907A" opacity={0.06} variant={2} className="pointer-events-none absolute -right-24 bottom-0 h-[30vw] w-[30vw] animate-blob-float-slow" />

      <div className="wrap relative z-10">
        <Reveal>
          <p className="eyebrow text-pinceau">Prête ?</p>
        </Reveal>
        <Reveal delay={70}>
          <h2 className="mx-auto mt-6 max-w-5xl font-display font-extrabold uppercase leading-[0.92] text-studio" style={{ fontSize: 'clamp(2.4rem,6vw,4.6rem)' }}>
            Ton prochain
            <br />
            balayage
            <br />
            <span className="text-pinceau">t&apos;attend.</span>
          </h2>
        </Reveal>
        <Reveal delay={130}>
          <p className="mx-auto mt-7 max-w-[480px] font-serif text-[20px] italic leading-relaxed text-studio/60">
            Du lundi au samedi jusqu&apos;à 20h30. 3 Bd de Sébastopol, Paris 1er.
          </p>
        </Reveal>
        <Reveal delay={190}>
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <DemoCTA
              ariaLabel="Prendre rendez-vous"
              className="bg-pinceau px-10 py-4 font-display text-[14px] font-bold uppercase tracking-wide text-encre transition-colors duration-300 hover:bg-studio"
            >
              Prendre RDV
            </DemoCTA>
            <a href="#realisations" className="link-underline font-serif text-[18px] italic text-pinceau">
              Voir nos réalisations ↑
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

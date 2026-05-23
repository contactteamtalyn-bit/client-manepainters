import { SmartImage } from '@/components/ui/SmartImage'
import { PaintBlob } from '@/components/ui/PaintBlob'
import { DemoCTA } from '@/components/DemoModal'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-studio pb-16 pt-[150px] md:pt-[120px]"
    >
      {/* Paint drops — tombent et s'étalent au load */}
      <PaintBlob color="#C4903E" opacity={0.2} variant={0} className="pointer-events-none absolute -left-16 -top-12 z-0 h-[36vw] w-[36vw] animate-paint-spread" />
      <PaintBlob color="#14120F" opacity={0.07} variant={1} className="pointer-events-none absolute -right-24 top-[70px] z-0 h-[32vw] w-[32vw] animate-paint-spread [animation-delay:0.3s]" />
      <PaintBlob color="#C8907A" opacity={0.16} variant={2} className="pointer-events-none absolute -bottom-[10vw] left-1/3 z-0 h-[28vw] w-[28vw] animate-paint-spread [animation-delay:0.6s]" />

      <div className="wrap-wide relative z-10 grid w-full items-center gap-12 md:grid-cols-[55fr_45fr] md:gap-12">
        {/* Texte */}
        <div>
          <p className="eyebrow animate-fade-up text-pinceau">Châtelet · Paris 1er · Lun-Sam jusqu&apos;à 20h30</p>
          <h1 className="mt-5 font-display font-extrabold uppercase leading-[0.86] text-encre" style={{ fontSize: 'clamp(3.4rem,9vw,7.5rem)' }}>
            <span className="block">
              <span className="inline-block animate-brush-in [animation-delay:0.2s]">The&nbsp;Mane</span>
            </span>
            <span className="block">
              <span className="inline-block animate-brush-in text-pinceau [animation-delay:0.45s]">Painters.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[430px] animate-fade-up font-serif text-[20px] italic leading-relaxed text-taupe [animation-delay:0.7s]">
            Les peintres de ta crinière. Balayage de star, coloration racée, coupe à sec. Châtelet, Paris 1er.
          </p>
          <p className="mt-5 animate-fade-up font-display text-[13px] font-medium tracking-wide text-pinceau [animation-delay:0.78s]">
            4,9★ · 321 avis · Lun-Sam 10h-20h30
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 animate-fade-up [animation-delay:0.86s]">
            <DemoCTA
              ariaLabel="Prendre rendez-vous"
              className="bg-encre px-9 py-4 font-display text-[14px] font-semibold tracking-wide text-studio transition-colors duration-300 hover:bg-pinceau hover:text-encre"
            >
              Prendre RDV
            </DemoCTA>
            <a href="#balayage" className="link-underline font-serif text-[18px] italic text-pinceau">
              Voir nos balayages ↓
            </a>
          </div>
        </div>

        {/* Photo — légèrement inclinée, effet atelier */}
        <div className="animate-fade-up [animation-delay:0.5s]">
          <div
            className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden border border-pinceau/30"
            style={{ transform: 'rotate(-2deg)' }}
          >
            <SmartImage
              src="/images/hero/balayage-star.jpg"
              alt="Balayage de star — The Mane Painters, Châtelet"
              fill
              priority
              sizes="(max-width:768px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

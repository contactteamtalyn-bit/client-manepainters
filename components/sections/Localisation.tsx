import { Reveal } from '@/components/ui/Reveal'
import { DemoCTA } from '@/components/DemoModal'

export function Localisation() {
  return (
    <section id="contact" className="bg-taupe-clair py-24 md:py-32">
      <div className="wrap grid items-stretch gap-12 md:grid-cols-2 md:gap-16">
        {/* Infos */}
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="eyebrow text-pinceau">— Viens nous voir</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-5 font-display font-extrabold uppercase leading-[0.9] text-encre" style={{ fontSize: 'clamp(2.6rem,5vw,4.2rem)' }}>
              3, Bd de
              <br />
              <span className="text-pinceau">Sébastopol.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 space-y-6 font-serif text-[16px] leading-relaxed text-encre/80">
              <div>
                <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-pinceau">Adresse</p>
                <p className="mt-1">3 Bd de Sébastopol · 75001 Paris · Châtelet</p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-pinceau">Horaires</p>
                <p className="mt-1">Lun–Sam · 10h00 – 20h30</p>
                <p>Dimanche · Fermé</p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-pinceau">Contact</p>
                <p className="mt-1">@themanepainters · Réservation via Planity</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <DemoCTA
              ariaLabel="Prendre rendez-vous"
              className="mt-9 inline-block self-start bg-encre px-8 py-4 font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-studio transition-colors hover:bg-pinceau hover:text-encre"
            >
              Prendre RDV →
            </DemoCTA>
          </Reveal>
        </div>

        {/* Carte */}
        <Reveal delay={120}>
          <div className="relative h-full min-h-[380px] overflow-hidden border border-encre/15">
            <iframe
              title="The Mane Painters — 3 Bd de Sébastopol, Paris 1er"
              src="https://www.google.com/maps?q=3+Boulevard+de+Sebastopol+75001+Paris&output=embed"
              className="absolute inset-0 h-full w-full"
              style={{ border: 0, filter: 'grayscale(0.3) contrast(0.95)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

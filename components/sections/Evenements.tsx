import { Reveal } from '@/components/ui/Reveal'
import { DemoCTA } from '@/components/DemoModal'

const cards = [
  { title: 'Mariée', price: 'Sur devis · 250€ à 400€', desc: 'Le jour le plus important. Coiffure couture sur devis.' },
  { title: 'Invitée', price: '150€ à 250€', desc: 'Pour briller autant que la mariée.' },
  { title: 'Spécial Soirée', price: '100€ à 150€', desc: "Une grosse soirée en approche ? Tu as besoin d'être canon !" },
]

export function Evenements() {
  return (
    <section className="bg-encre py-24 text-studio md:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow text-pinceau">— Occasions spéciales</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.95]" style={{ fontSize: 'clamp(2rem,3.6vw,3rem)' }}>
              Ton grand
              <br />
              <span className="text-pinceau">jour.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <div className="flex h-full flex-col border border-pinceau/15 bg-encre-card p-9">
                <h3 className="font-display text-[28px] font-bold text-studio">{c.title}</h3>
                <p className="mt-2 font-serif text-[15px] italic text-pinceau">{c.price}</p>
                <p className="mt-4 flex-1 font-serif text-[15px] leading-relaxed text-studio/70">{c.desc}</p>
                <DemoCTA
                  ariaLabel={`Réserver — ${c.title}`}
                  className="link-underline mt-6 self-start font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-pinceau"
                >
                  Réserver →
                </DemoCTA>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

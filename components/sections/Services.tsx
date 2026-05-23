import { Reveal } from '@/components/ui/Reveal'
import { Tilt } from '@/components/ui/Tilt'
import { cn } from '@/lib/utils'

type Service = { title: string; price: string; desc: string; badge?: string; feature?: boolean }

const services: Service[] = [
  { title: 'Balayage de Star', price: 'À partir de 135€', desc: 'Lumière, reflets, contrastes. Patine + brushing inclus.', badge: 'Notre signature', feature: true },
  { title: 'Balayage Big Change', price: 'À partir de 170€', desc: 'Pour les gros changements et les couleurs ratées. Soin profond inclus.', badge: 'Color correction' },
  { title: 'Coloration', price: 'À partir de 58€', desc: 'Racines, tête entière, nuances. La jeunesse éternelle.' },
  { title: 'Coupe à Sec', price: 'À partir de 25€', desc: 'Sculpter le cheveu, pas le couper.', badge: 'Technique exclusive' },
  { title: 'Soin Tokio Inkarami', price: 'À partir de 80€', desc: '8 kératines japonaises. Ultra brillance 6-8 semaines.', badge: 'Prix Nobel' },
  { title: 'Lissage Brésilien', price: 'À partir de 130€', desc: 'Kératine liquide. Éclat, brillance, douceur, réparation.' },
  { title: 'Décoloration', price: 'À partir de 150€', desc: 'Blond polaire, strawberry blond, pastels. Tu veux du fun !' },
  { title: 'Extensions Weft', price: 'Sur devis', desc: 'Longueur, volume, mouvement. Rendez-vous diagnostic obligatoire.' },
]

export function Services() {
  return (
    <section id="services" className="bg-encre py-24 text-studio md:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow text-pinceau">— Ce qu&apos;on fait</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.95]" style={{ fontSize: 'clamp(2rem,3.6vw,3rem)' }}>
              Toute la
              <br />
              <span className="text-pinceau">palette.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 80}>
              <Tilt max={4}>
                <div className={cn('flex h-full flex-col border border-pinceau/15 p-8', s.feature ? 'bg-pinceau-sombre' : 'bg-encre-card')}>
                  {s.badge && (
                    <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-pinceau">{s.badge}</span>
                  )}
                  <h3 className={cn('font-display text-[24px] font-bold text-studio', s.badge ? 'mt-3' : 'mt-0')}>{s.title}</h3>
                  <p className="mt-2 font-display text-[28px] font-extrabold text-pinceau">{s.price}</p>
                  <p className="mt-3 font-serif text-[15px] leading-relaxed text-studio/70">{s.desc}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

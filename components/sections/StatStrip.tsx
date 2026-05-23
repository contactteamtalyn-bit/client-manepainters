import { Reveal } from '@/components/ui/Reveal'
import { CountUp } from '@/components/ui/CountUp'

const stats: { to?: number; value?: string; label: string }[] = [
  { value: '4,9★', label: 'Avis Planity' },
  { to: 321, label: 'Clientes convaincues' },
  { to: 2, label: 'Artistes coloristes' },
  { value: '20h30', label: 'On ferme quand même' },
]

export function StatStrip() {
  return (
    <section className="bg-encre">
      <div className="grid grid-cols-2 gap-px bg-pinceau/20 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 80} className="bg-encre px-6 py-14 text-center">
            {s.to != null ? (
              <CountUp to={s.to} className="block font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-none text-studio" />
            ) : (
              <span className="block font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-none text-studio">{s.value}</span>
            )}
            <span className="mt-4 block font-display text-[11px] font-medium uppercase tracking-[0.16em] text-pinceau">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

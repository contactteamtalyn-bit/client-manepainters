import { Reveal } from '@/components/ui/Reveal'

// Vrais avis Planity (verbatim).
const avis = [
  { text: "Très professionnel, Philippe m'a fait passer d'un châtain (cheveux jamais teints) à un blond clair. Mes cheveux sont beaux, pas cassés. Et l'ambiance dans le salon est top avec la musique.", meta: '5,0★ · Mai 2026' },
  { text: 'Toujours très contente de mon passage au salon, deux super coiffeurs !', meta: '4,8★ · Mai 2026' },
  { text: "Je suis arrivée avec un balayage et une coupe ratés, Philippe a réussi à tout corriger comme je le voulais. Très professionnel et adorable, merci encore.", meta: '5,0★ · Mai 2026' },
  { text: 'Merci beaucoup Sofiane pour le rattrapage et les conseils ! Je reviendrai pour le balayage.', meta: '5,0★ · Avril 2026' },
  { text: "L'équipe est agréable et pro. À l'écoute et le résultat au rendez-vous. Dédicace à Philippe pour le brushing souple !!! Magnifique ❤️", meta: '5,0★ · Avril 2026' },
]

export function Avis() {
  return (
    <section className="bg-taupe-clair py-24 md:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow text-pinceau">321 avis Planity</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.95] text-encre" style={{ fontSize: 'clamp(2rem,3.6vw,3rem)' }}>
              Ils nous
              <br />
              <span className="text-pinceau">font confiance.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {avis.map((a, i) => (
            <Reveal key={i} delay={(i % 3) * 90}>
              <figure className="flex h-full flex-col border border-pinceau/25 bg-studio p-8">
                <span aria-hidden className="font-display font-extrabold leading-[0.5] text-pinceau" style={{ fontSize: '4.5rem' }}>
                  &ldquo;
                </span>
                <blockquote className="-mt-2 font-serif text-[16px] italic leading-[1.7] text-encre/85">{a.text}</blockquote>
                <span className="my-5 block h-px w-[40px] bg-pinceau" aria-hidden />
                <figcaption className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-encre">{a.meta}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

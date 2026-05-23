import { SmartImage } from '@/components/ui/SmartImage'
import { Reveal } from '@/components/ui/Reveal'
import { PaintBlob } from '@/components/ui/PaintBlob'

export function LaCoupeASec() {
  return (
    <section className="bg-taupe-clair py-24 md:py-32">
      <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow text-pinceau">— Technique exclusive</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.9] text-encre" style={{ fontSize: 'clamp(2.6rem,5vw,4.2rem)' }}>
              La coupe
              <br />
              <span className="text-pinceau">à sec.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 font-serif text-[18px] leading-[1.7] text-encre/80">
              Toutes nos coupes sont réalisées à sec. Tu te demandes pourquoi ? La coupe à sec, c&apos;est
              sculpter le cheveu. Cette technique se réalise sur tous types de cheveux — et elle est encore plus
              recommandée sur les cheveux bouclés ou frisés.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 font-serif text-[18px] leading-[1.7] text-encre/80">
              Quand les boucles sont mouillées, elles se détendent et gagnent en longueur. Lors du séchage,
              elles remontent — et personne ne peut savoir à quel point. À sec, on voit exactement ce qu&apos;on
              fait. On sculpte. On crée.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 font-serif text-[18px] leading-[1.7] text-encre/80">
              Le shampoing, c&apos;est à la fin. Bonus : tu repars sans les petits cheveux qui grattent.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-ardoise">
              Coupes courtes · mi-longs · longs · bouclés · frisés
            </p>
            <div className="mt-6 space-y-2 font-display text-[14px] text-encre">
              <div className="flex justify-between border-b border-encre/10 pb-2"><span>Shampoing + Coupe + Coiffage</span><span className="font-extrabold text-pinceau">60€</span></div>
              <div className="flex justify-between border-b border-encre/10 pb-2"><span>Shampoing + Coiffage</span><span className="font-extrabold text-pinceau">45€</span></div>
              <div className="flex justify-between"><span>Shampoing + Séchage Naturel</span><span className="font-extrabold text-pinceau">25€</span></div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative">
            <PaintBlob color="#C4903E" opacity={0.12} variant={2} className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 animate-blob-float" />
            <div className="relative aspect-[4/5] overflow-hidden border border-pinceau/30">
              <SmartImage src="/images/salon/coupe.jpg" alt="Coupe à sec — The Mane Painters" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-encre-profond py-16 text-studio">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-[16px] font-extrabold uppercase tracking-tight text-studio">The Mane Painters</p>
            <p className="mt-2 font-serif text-[14px] italic text-pinceau">Coiffeur Coloriste · Châtelet · Paris 1er</p>
            <p className="mt-4 font-serif text-[14px] leading-relaxed text-studio/60">
              3 Bd de Sébastopol · 75001 Paris
              <br />
              @themanepainters · Réservation Planity
            </p>
          </div>

          <div className="font-serif text-[14px] leading-relaxed text-studio/60">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-pinceau">Horaires</p>
            <p className="mt-2">Lundi – Samedi · 10h – 20h30</p>
            <p>Dimanche · Fermé</p>
          </div>

          <div className="font-serif text-[14px] leading-relaxed text-studio/60">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-pinceau">Les artistes</p>
            <p className="mt-2">Sofiane &amp; Philippe — peintres de crinière, à ta toile du lundi au samedi.</p>
          </div>
        </div>

        {/* Bandeau anti-vol */}
        <div className="mt-12 border border-pinceau/40 bg-encre/40 p-5 text-center">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-pinceau">
            ⚠ Maquette démonstration non finale
          </p>
          <p className="mt-2 font-serif text-[13px] leading-relaxed text-studio/60">
            Site créé par Maison Talyn —{' '}
            <a href="https://instagram.com/maison.talyn" target="_blank" rel="noopener noreferrer" className="text-pinceau underline underline-offset-2">
              @maison.talyn
            </a>
            . Tous les contenus sont des placeholders. Contact pour publication : @maison.talyn
          </p>
        </div>

        <p className="mt-8 text-center font-display text-[11px] text-studio/35">
          © {new Date().getFullYear()} The Mane Painters · Maquette Maison Talyn
        </p>
      </div>
    </footer>
  )
}

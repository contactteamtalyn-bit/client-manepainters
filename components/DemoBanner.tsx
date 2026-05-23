export function DemoBanner() {
  return (
    <a
      href="https://instagram.com/maison.talyn"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-0 right-0 top-0 z-[60] block border-b border-pinceau bg-encre text-center"
    >
      <p className="px-4 py-2.5 font-display text-[11px] uppercase tracking-[0.18em] text-studio/90">
        Maquette démo · Réalisée par Maison Talyn pour The Mane Painters · Non finalisée ·{' '}
        <span className="text-pinceau">@maison.talyn</span>
      </p>
    </a>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { DemoCTA } from '@/components/DemoModal'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Balayage', href: '#balayage' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Le salon', href: '#salon' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-[38px] z-50 transition-colors duration-300',
        scrolled ? 'border-b border-encre/10 bg-studio/85 backdrop-blur-md' : 'bg-transparent'
      )}
    >
      <nav className="wrap-wide flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-[18px] font-extrabold uppercase tracking-tight text-encre">
          The Mane <span className="text-pinceau">Painters</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline font-display text-[13px] font-medium tracking-wide text-encre/70 transition-colors hover:text-pinceau"
            >
              {l.label}
            </a>
          ))}
        </div>

        <DemoCTA
          ariaLabel="Prendre rendez-vous"
          className="bg-encre px-6 py-2.5 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-studio transition-colors duration-300 hover:bg-pinceau hover:text-encre"
        >
          Prendre RDV
        </DemoCTA>
      </nav>
    </header>
  )
}

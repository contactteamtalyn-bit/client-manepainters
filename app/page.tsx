import { Hero } from '@/components/sections/Hero'
import { StatStrip } from '@/components/sections/StatStrip'
import { BalaygeDeStar } from '@/components/sections/BalaygeDeStar'
import { LaCoupeASec } from '@/components/sections/LaCoupeASec'
import { Services } from '@/components/sections/Services'
import { Realisations } from '@/components/sections/Realisations'
import { Avis } from '@/components/sections/Avis'
import { Evenements } from '@/components/sections/Evenements'
import { LeSalon } from '@/components/sections/LeSalon'
import { Localisation } from '@/components/sections/Localisation'
import { BookingCTA } from '@/components/sections/BookingCTA'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <StatStrip />
      <BalaygeDeStar />
      <LaCoupeASec />
      <Services />
      <Realisations />
      <Avis />
      <Evenements />
      <LeSalon />
      <Localisation />
      <BookingCTA />
      <Footer />
    </main>
  )
}

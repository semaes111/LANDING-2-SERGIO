import { Suspense } from 'react'
import Spatial from '../sections/Spatial'
import Philosophy from '../sections/Philosophy'
import LogosBar from '../sections/LogosBar'
import ProblemSection from '../sections/ProblemSection'
import Works from '../sections/Works'
import DoctorSection from '../sections/DoctorSection'
import PricingSection from '../sections/PricingSection'
import TechnologySection from '../sections/TechnologySection'
import Capabilities from '../sections/Capabilities'
import TechShowcase from '../sections/TechShowcase'
import BMICalculator from '../sections/BMICalculator'
import Hero from '../sections/Hero'
import LocationSection from '../sections/LocationSection'

/** Cada sección va en su propio Suspense: React las activa de una en una y la página no se bloquea al abrirse. */
export default function Inicio() {
  return (
    <>
      <Suspense>
        <Spatial />
      </Suspense>
      <Suspense>
        <Philosophy />
      </Suspense>
      <Suspense>
        <LogosBar />
      </Suspense>
      <Suspense>
        <ProblemSection />
      </Suspense>
      <Suspense>
        <Works />
      </Suspense>
      <Suspense>
        <DoctorSection />
      </Suspense>
      <Suspense>
        <PricingSection />
      </Suspense>
      <Suspense>
        <TechnologySection />
      </Suspense>
      <Suspense>
        <Capabilities />
      </Suspense>
      <Suspense>
        <TechShowcase />
      </Suspense>
      <Suspense>
        <BMICalculator />
      </Suspense>
      <Suspense>
        <Hero />
      </Suspense>
      <Suspense>
        <LocationSection />
      </Suspense>
    </>
  )
}

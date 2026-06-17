import { useEffect } from 'react'
import {
  HeroSection,
  OverviewSection,
  DivisionsSection,
  WhyUsSection,
  StatsSection,
  GallerySection,
  TestimonialsSection,
  CtaBanner,
} from '../components/sections/HomeSections'
import ContactSection from '../components/sections/ContactSection'

export default function HomePage() {
  useEffect(() => {
    document.title = 'SAGAN Group – Trusted Since 2000'
  }, [])

  return (
    <>
      <HeroSection />
      <OverviewSection />
      <DivisionsSection />
      <WhyUsSection />
      <StatsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <CtaBanner />
    </>
  )
}

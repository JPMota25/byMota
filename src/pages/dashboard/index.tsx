import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { ArchitectureSection } from './forms/components/ArchitectureSection'
import { ContactSection } from './forms/components/ContactSection'
import { ExperienceSection } from './forms/components/ExperienceSection'
import { HeroSection } from './forms/components/HeroSection'
import { LabsSection } from './forms/components/LabsSection'
import { ModulesSection } from './forms/components/ModulesSection'

export default function DashboardPage() {
  const { hash } = useLocation()

  // Deep links to a section (e.g. /#contact, or a top bar link from /labs)
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <>
      <HeroSection />
      <ArchitectureSection />
      <ModulesSection />
      <ExperienceSection />
      <LabsSection />
      <ContactSection />
    </>
  )
}

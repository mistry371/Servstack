'use client'

import HeroSection from '@/components/home/HeroSection'
import ServicesPreview from '@/components/home/ServicesPreview'
import TechnologyExpertise from '@/components/home/TechnologyExpertise'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import IndustriesServed from '@/components/home/IndustriesServed'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import Testimonials from '@/components/home/Testimonials'
import CTASection from '@/components/home/CTASection'
import StatsSection from '@/components/home/StatsSection'
import ProcessSection from '@/components/home/ProcessSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesPreview />
      <TechnologyExpertise />
      <ProcessSection />
      <WhyChooseUs />
      <IndustriesServed />
      <FeaturedProjects />
      <Testimonials />
      <CTASection />
    </>
  )
}

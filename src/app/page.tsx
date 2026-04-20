import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import LocationSection from '@/components/LocationSection'
import PricingSection from '@/components/PricingSection'
import GrandValleysSection from '@/components/GrandValleysSection'
import FeaturesSection from '@/components/FeaturesSection'
import UnitsSection from '@/components/UnitsSection'
import GallerySection from '@/components/GallerySection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import StickyCTA from '@/components/StickyCTA'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LocationSection />
        <PricingSection />
        <GrandValleysSection />
        <FeaturesSection />
        <UnitsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}

import Header from "@/components/header"
import HeroSlider from "@/components/hero-slider"
import AboutImage from "@/components/about-image"
import AboutWithFacilities from "@/components/aboutwithfacilities"
import FeaturesGrid from "@/components/features-grid"
import RoomBookingSection from "@/components/room-booking-section"
import GallerySection from "@/components/gallery-section"
import FacilitiesSection from "@/components/facilities-section"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"
import NearbyPlacesSlider from "@/components/NearbyPlacesSlider"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSlider />
      {/* <AboutSection />
      <FeaturesGrid /> */}
      <AboutWithFacilities />
      <RoomBookingSection />
      <GallerySection />
      <FacilitiesSection />
      <TestimonialsSection />
      <NearbyPlacesSlider />
      <Footer />
    </main>
  )
}

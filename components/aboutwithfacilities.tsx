import AboutSection from "@/components/about-section";
import AboutImage from "@/components/about-image";
import FeaturesGrid from "@/components/features-grid";

export default function AboutWithFacilities() {
  return (
    <>
      <AboutSection />
      <AboutImage />    {/* 👈 New component */}
      <FeaturesGrid />
    </>
  );
}

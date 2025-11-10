"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

export default function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section
      ref={ref}
      className={`w-full bg-cream-50 py-12 sm:py-16 md:py-20 px-4 transition-all duration-1000 ${
        isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
      }`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-6 md:mb-8 transition-all duration-1000 ${
            isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
          }`}
        >
          About Sparkle Inn Hotel
        </h2>
        <p
          className={`text-sm sm:text-base text-gray-700 leading-relaxed text-pretty transition-all duration-1000 delay-200 ${
            isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
          }`}
        >
          At Sparkle Inn, we pride ourselves on delivering exceptional hospitality that transforms your stay into an
          unforgettable experience. Our carefully curated accommodations blend modern comfort with timeless elegance,
          ensuring every guest enjoys the highest standards of service and luxury.
        </p>
      </div>
    </section>
  )
}

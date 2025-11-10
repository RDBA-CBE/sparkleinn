"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const facilities = [
  {
    title: "Spa Experience",
    description: "Rejuvenate your mind and body in our serene spa sanctuary.",
    image: "/luxury-spa-facility.jpg",
  },
  {
    title: "Restaurant",
    description: "Savor exquisite cuisine crafted by our acclaimed chefs.",
    image: "/upscale-restaurant-interior.png",
  },
  {
    title: "Explore",
    description: "Unwind in elegant surroundings with premium service and refreshments.",
    image: "/luxury-hotel-lobby.png",
  },
]

export default function FacilitiesSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section ref={ref} className="w-full bg-cream-50 py-12 sm:py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${
            isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
          }`}
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-4">
            Exceptional Facilities, Extraordinary Stays
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            From world-class amenities to personalized services, we ensure every moment of your stay is unforgettable.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? "animate-in fade-in scale-100" : "opacity-0 scale-95"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              <div className="relative h-72 overflow-hidden rounded-lg group">
                <img
                  src={facility.image || "/placeholder.svg"}
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* White Box with Title - Positioned Middle-Left */}
                <div className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white px-6 py-4 rounded-sm shadow-md max-w-xs">
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-gray-900">{facility.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

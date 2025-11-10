"use client"

import { useState } from "react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import { ChevronLeft, ChevronRight } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    images: ["/luxury-spa-lounge.jpg", "/upscale-restaurant-dining.jpg", "/elegant-hotel-lobby.png"],
    title: "Exquisite Spa & Relaxation",
    description: "Experience luxury and comfort in our world-class facilities",
  },
  {
    id: 2,
    images: ["/elegant-hotel-lobby.png", "/luxury-spa-lounge.jpg", "/upscale-restaurant-dining.jpg"],
    title: "Fine Dining Experience",
    description: "Exceptional culinary artistry in an elegant setting",
  },
  {
    id: 3,
    images: ["/upscale-restaurant-dining.jpg", "/elegant-hotel-lobby.png", "/luxury-spa-lounge.jpg"],
    title: "Lobby Elegance",
    description: "Welcome to sophistication and refined hospitality",
  },
]

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { ref, isVisible } = useIntersectionObserver()

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length)
  }

  const current = galleryItems[currentIndex]

  return (
    <section ref={ref} className="w-full bg-white">
      {/* Header - Centered with max width */}
      <div className="px-4 py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
            }`}
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-4">A Glimpse Into Our World</h2>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisl ut aliquip ex
              ea commodo consequat.
            </p>
          </div>
        </div>
      </div>

      <div
        className={`w-full px-4 transition-all duration-1000 ${
          isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {current.images.map((image, index) => (
            <div key={index} className="w-full h-64 sm:h-72 md:h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src={image || "/placeholder.svg"}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div
            className={`bg-gray-100 rounded-lg p-6 sm:p-8 transition-all duration-1000 delay-200 ${
              isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-between gap-4 sm:gap-6">
              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="flex-shrink-0 p-2 text-gray-600 hover:text-gold-600 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Center Caption */}
              <div className="flex-1 text-center">
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-gray-900 mb-2">{current.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{current.description}</p>
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="flex-shrink-0 p-2 text-gray-600 hover:text-gold-600 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

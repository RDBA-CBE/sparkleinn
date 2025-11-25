"use client"

import { useState } from "react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    id: 1,
    text: "Our stay at Sparkle Inn was absolutely exceptional. The attention to detail and warm hospitality made us feel like royalty. We cannot wait to return!",
    author: "Sarah Johnson",
  },
  {
    id: 2,
    text: "From the moment we arrived, we were impressed by the impeccable service and luxurious accommodations. Every staff member went above and beyond to ensure our comfort.",
    author: "Michael Chen",
  },
  {
    id: 3,
    text: "Sparkle Inn exceeded all our expectations. The rooms are stunning, the amenities are top-notch, and the restaurant serves incredible food. Highly recommended!",
    author: "Emma Williams",
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { ref, isVisible } = useIntersectionObserver()

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section ref={ref} className="w-full bg-white py-12 sm:py-16 md:py-20 px-4">
      {/* Section Header */}
      <h2
        className={` text-3xl sm:text-4xl md:text-5xl text-gray-900 text-center mb-16 transition-all duration-1000 ${
          isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
        }`}
      >
        Stories from Our Guests
      </h2>

      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center md:gap-12">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="p-2 text-gray-600 hover:text-gold-600 transition-colors flex-shrink-0"
          >
            <ChevronLeft  className='text-gray-700 h-10 w-10 sm:h-14 sm:w-14 md:h-20 md:w-20 cursor-pointer' strokeWidth={0.5}  />
          </button>

          {/* Testimonial Content */}
          <div className={`flex-1 py-8 transition-all duration-500 ${isVisible ? "animate-in fade-in" : "opacity-0"}`}>
            <p className=" text-center mb-6 leading-relaxed">
              {current.text}
            </p>
            <p className="text-center text-gold-600">{current.author}</p>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="p-2 text-gray-600 hover:text-gold-600 transition-colors flex-shrink-0"
          >
            <ChevronRight  className='text-gray-700 h-10 w-10 sm:h-14 sm:w-14 md:h-20 md:w-20 cursor-pointer' strokeWidth={0.5} />
          </button>
        </div>
      </div>
    </section>
  )
}

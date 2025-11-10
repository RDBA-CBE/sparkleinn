"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import { Zap, Lock, Phone, Utensils, Clock } from "lucide-react"

const features = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Room Amenities",
    description: "Indulge in a suite of curated amenities designed for your comfort and convenience.",
  },
  {
    icon: <Lock className="w-8 h-8" />,
    title: "Room Accommodations",
    description: "Select from our collection of thoughtfully appointed rooms, each offering unique character.",
  },
  {
    icon: <Utensils className="w-8 h-8" />,
    title: "Mini Refrigerator",
    description: "Keep your favorite beverages and snacks chilled in your private in-room refrigerator.",
  },
  {
    icon: <Lock className="w-8 h-8" />,
    title: "In-Room Safe",
    description: "Secure your valuables with our complimentary in-room safety deposit boxes.",
  },
  {
    icon: <Phone className="w-8 h-8" />,
    title: "Telephone with Direct Dialing",
    description: "Stay connected with direct dial phone service available in every room.",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "24-hour Room Service",
    description: "Enjoy round-the-clock dining service to satisfy your cravings at any time.",
  },
]

export default function FeaturesGrid() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section ref={ref} className="w-full bg-white py-12 sm:py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col items-start gap-4 transition-all duration-700 ${
                isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              <div className="text-gold-600 transform transition-transform duration-500 hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="font-serif text-lg sm:text-xl text-gray-900">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

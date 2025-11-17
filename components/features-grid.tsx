"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import Image from 'next/image';

const features = [
  {
    icon: (<Image src="/icons-04.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Air Conditioning",
    description: "Indulge in a suite of curated amenities designed for your comfort and convenience.",
  },
  {
    icon:(<Image src="/icons-01.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Complimentary Wi-Fi",
    description: "Select from our collection of thoughtfully appointed rooms, each offering unique character.",
  },
  {
   icon: (<Image src="/icons-05.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Mini Refrigerator",
    description: "Keep your favorite beverages and snacks chilled in your private in-room refrigerator.",
  },
  {
    icon: (<Image src="/icons-02.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "In-Room Safe",
    description: "Secure your valuables with our complimentary in-room safety deposit boxes.",
  },
  {
    icon: (<Image src="/icons-03.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Telephone with Direct Dialing",
    description: "Stay connected with direct dial phone service available in every room.",
  },
  {
    icon: (<Image src="/icons-06.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "24-hour Room Service",
    description: "Enjoy round-the-clock dining service to satisfy your cravings at any time.",
  },
]

export default function FeaturesGrid() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section ref={ref} className="w-full bg-custom-light backdrop-blur-sm pb-12 sm:pb-16 md:pb-20 px-4">
      <div className="max-w-6xl mx-auto px-4">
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
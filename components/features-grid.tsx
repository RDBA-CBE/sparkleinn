"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import Image from 'next/image';

const features = [
  {
    icon: (<Image src="/icons-04.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Air Conditioning",
    description: "Beat the heat and unwind in cool comfort after a busy day in Sivakasi",
  },
  {
    icon:(<Image src="/icons-01.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Complimentary Wi-Fi",
    description: "Remain effortlessly connected for work, leisure or communication from check-in to check-out.",
  },
  // {
  //  icon: (<Image src="/icons-05.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
  //   title: "Mini Refrigerator",
  //   description: "Protect valuables securely in-room, ensuring peace of mind throughout your stay",
  // },
  {
    icon: (<Image src="/icons-02.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "In-Room Safe",
    description: "Protect valuables securely in-room, ensuring peace of mind throughout your stay",
  },
  {
    icon: (<Image src="/icons-03.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "Telephone with Direct Dialing",
    description: "Stay effortlessly connected with direct-dial telephones for quick assistance anytime",
  },
  {
    icon: (<Image src="/icons-06.png" alt="Utensils Icon" width={40} height={40} className="object-contain"/>),
    title: "24-hour Room Service",
    description: "Enjoy 24-hour room service, delivering comforting and delicious meals to you.",
  },
]

export default function FeaturesGrid() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section ref={ref} className="w-full bg-custom-light backdrop-blur-sm pb-12 sm:pb-16 md:pb-20 px-4">
      <div className="max-w-7xl mx-auto px-4">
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
              <h3 className="font-heading text-lg sm:text-xl text-gray-900">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
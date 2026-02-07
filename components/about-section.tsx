'use client';

import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

export default function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section ref={ref} className='w-full bg-white py-12 sm:py-16 md:py-20 px-4'>
      <div className='max-w-7xl mx-auto text-center'>
        <h2
          className={`text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-6 md:mb-8 transition-all duration-1000 ${
            isVisible
              ? 'animate-in fade-in slide-in-from-bottom-8'
              : 'opacity-0'
          }`}
        >
          Explore Sparkle Inn:
          <br /> The Trusted Business Hotel in Sivakasi
        </h2>
        <p
          className={`text-sm sm:text-base text-gray-700 leading-relaxed text-pretty transition-all duration-1000 delay-200 ${
            isVisible
              ? 'animate-in fade-in slide-in-from-bottom-8'
              : 'opacity-0'
          }`}
        >
          Located in the vibrant town of Sivakasi, Sparkle Inn offers a perfect
          balance of luxury, comfort and affordability. Designed for today’s
          discerning travelers, whether visiting for business, leisure or
          spiritual exploration, the inn delivers warm service, contemporary
          amenities, and thoughtfully curated spaces that make every stay
          effortless and memorable. Conveniently located just 100 meters from
          Sivakasi Bus Stop, 2 km from Sivakasi Railway Station, and 52 km from
          Madurai Airport, the property ensures effortless connectivity for both
          business and leisure travellers.
        </p>
        <p
          className={`text-sm mt-4 sm:text-base text-gray-700 leading-relaxed text-pretty transition-all duration-1000 delay-200 ${
            isVisible
              ? 'animate-in fade-in slide-in-from-bottom-8'
              : 'opacity-0'
          }`}
        >
          Its strategic location also places you close to popular spiritual
          landmarks and scenic picnic spots, making it an ideal base to explore
          the surroundings or attend professional commitments with ease.
        </p>
      </div>
    </section>
  );
}

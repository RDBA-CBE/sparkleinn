'use client';

import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import Image from 'next/image';

export default function AboutImage() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      ref={ref}
      className='
    w-full 
    max-w-full
    overflow-x-hidden
    px-4 
    pb-20
    relative
    bg-[linear-gradient(180deg,white_0%,white_50%,var(--custom-light)_50%,var(--custom-light)_100%)]
  '
      style={{
        ['--custom-light' as any]: '#faf9f5',
      }}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-1000 ${
          isVisible ? 'animate-in fade-in slide-in-from-bottom-8' : 'opacity-0'
        }`}
      >
        <Image
          src='/homepage/about.webp'
          alt='Hotel Room Interior'
          width={1600}
          height={900}
          className='w-full h-auto object-cover'
          priority
        />
      </div>
    </section>
  );
}

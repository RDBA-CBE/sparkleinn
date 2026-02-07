'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: '/banner.png',
    title: 'LIVE',
    subtitle: 'Experience unique stay and sophisticated comfort',
  },
  {
    image: '/modern-luxury-bedroom-with-king-bed-panoramic-view.jpg',
    title: 'LIVE',
    subtitle: 'Experience unique stay and sophisticated comfort',
  },
  {
    image: '/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg',
    title: 'LIVE',
    subtitle: 'Experience unique stay and sophisticated comfort',
  },
  {
    image: '/luxury-spa-resort-pool-sunset-ambient-lighting.jpg',
    title: 'LIVE',
    subtitle: 'Experience unique stay and sophisticated comfort',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);

  useEffect(() => {
    if (!isAutoPlay || slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
    setIsAutoPlay(false);
  };

  return (
    <section className="relative h-[450px] sm:h-[550px] md:h-[700px] overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
            <div className="absolute block pointer-events-auto left-[608px] top-[230px] z-10 visibility-visible perspective-[601px]"></div>

            <h1 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white drop-shadow-lg text-pretty hero-thin">
              {slide.title}
            </h1>
            <p className="mt-4 text-center text-sm sm:text-base md:text-lg text-gray-100 drop-shadow-md banner-subtitle">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 transition-colors hero-arrow hero-arrow-left hidden sm:block"
        aria-label="Previous slide"
      >
        <ChevronLeft
          className="text-white h-26 w-26 cursor-pointer"
          strokeWidth={0.5}
        />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 transition-colors hero-arrow hero-arrow-right hidden sm:block"
        aria-label="Next slide"
      >
        <ChevronRight
          className="text-white h-26 w-26 cursor-pointer"
          strokeWidth={0.5}
        />
      </button>

      {/* Dot Indicators */}
      {/* <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'bg-gold-400 w-8 h-2.5'
                : 'bg-white/40 w-2.5 h-2.5 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div> */}
    </section>
  );
}

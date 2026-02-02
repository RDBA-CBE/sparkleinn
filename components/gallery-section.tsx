'use client';

import { useState, useEffect, useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';

const galleryItems = [
  {
    id: 1,
    images: '/diningandspa.jpg',
    title: 'Exquisite Spa & Relaxation',
    description: 'Experience luxury and comfort in our world-class facilities',
  },
  {
    id: 2,
    images: '/dining.jpg', // shifted forward

    title: 'Fine Dining Experience',
    description: 'Exceptional culinary artistry in an elegant setting',
  },
  {
    id: 3,
    images: '/lobby.jpg',
    title: 'Lobby Elegance',
    description: 'Welcome to sophistication and refined hospitality',
  },
  {
    id: 4,
    images: '/diningandspa.jpg',
    title: 'Exquisite Spa & Relaxation',
    description: 'Experience luxury and comfort in our world-class facilities',
  },
  {
    id: 5,
    images: '/dining.jpg', // shifted forward

    title: 'Fine Dining Experience',
    description: 'Exceptional culinary artistry in an elegant setting',
  },
  {
    id: 6,
    images: '/lobby.jpg',
    title: 'Lobby Elegance',
    description: 'Welcome to sophistication and refined hospitality',
  },
];

function useIsDesktop() {
  if (typeof window === 'undefined') return false; // prevents hydration issues
  return window.matchMedia('(min-width: 768px)').matches;
}

const isDesktop = useIsDesktop();

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isVisible } = useIntersectionObserver();

  const swiperRef: any = useRef(null);

  // const handlePrev = () => {
  //   setCurrentIndex(
  //     (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
  //   );
  // };

  // const handleNext = () => {
  //   setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  // };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const current = galleryItems[currentIndex];

  return (
    <section ref={ref} className='w-full bg-white'>
      {/* Header */}
      <div className='px-4 pt-0 pb-12 sm:pb-16 md:pb-20'>
        <div className='max-w-7xl mx-auto'>
          <div
            className={`text-center transition-all duration-1000 ${
              isVisible
                ? 'animate-in fade-in slide-in-from-bottom-8'
                : 'opacity-0'
            }`}
          >
            <h2 className='text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-4 !mt-0'>
              Stay that boosts productivity
            </h2>
            <p className='mx-auto text-sm sm:text-base text-gray-600 leading-relaxed'>
              A productive stay begins with comfort at Sparkle Inn, Sivakasi.
              Spacious rooms, modern decor, high-speed Wi-Fi and practical
              workspaces ensure seamless work and rest. Guests enjoy attentive
              24/7 service, smooth check-in/out and thoughtful amenities.
              Whether visiting for business or leisure, Sparkle Inn provides a
              comfortable, convenient and memorable experience in the heart of
              Sivakasi.
            </p>
          </div>
        </div>
      </div>

      <div className='overflow-x-hidden'>
        <div className='relative'>
          {/* Desktop Text Box #2 (BEIGE) — HIDE ON MOBILE */}
          <div
            className='absolute hidden md:block z-10 w-[90%] max-w-[68rem] md:bottom-[30px] lg:bottom-[95px]'
            style={{
              left: '50%',
              transform: 'translateX(-50%)',
              // auto adjusts based on screen
            }}
          >
            <div
              className={`bg-custom-beige p-6 pt-40 sm:p-8 transition-all duration-1000 delay-200 hidden md:block ${
                isVisible
                  ? 'animate-in fade-in slide-in-from-bottom-8'
                  : 'opacity-0'
              }`}
            >
              <div className='flex items-center justify-between pt-52'>
                <button
                  onClick={handlePrev}
                  className='p-2 text-gray-600 hover:text-gold-600 transition-colors'
                >
                  <ChevronLeft
                    className='h-20 w-20 cursor-pointer'
                    strokeWidth={0.5}
                  />
                </button>

                <div className='flex-1 text-center'>
                  <h3 className='text-xl sm:text-2xl md:text-3xl text-gray-900 mb-2'>
                    {current?.title}
                  </h3>
                  <p className='text-xs sm:text-sm text-gray-600'>
                    {current?.description}
                  </p>
                </div>

                <button
                  onClick={handleNext}
                  className='p-2 text-gray-600 hover:text-gold-600 transition-colors'
                >
                  <ChevronRight
                    className='h-20 w-20 cursor-pointer'
                    strokeWidth={0.5}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* MAIN IMAGE GRID */}
          <div
            className='relative pb-[0px]         
              sm:pb-[0px]       
              md:pb-[180px]      
              lg:pb-[220px]       
              xl:pb-[260px]'
          >
            <div
              className={`w-full transition-all duration-1000 relative z-20 ${isVisible}`}
            >
              {/* DESKTOP GRID */}
              <div className='block '>
                <div className='gallery-slider'>
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    slidesPerView={2.5}
                    centeredSlides={true} // Required for 3/4 - full - 3/4 effect
                    initialSlide={1} // So carousel starts aligned properly
                    spaceBetween={54}
                    grabCursor={true}
                    className='room-slider'
                    autoplay={true}
                    loop
                    breakpoints={{
                      320: {
                        slidesPerView: 1,
                        centeredSlides: true,
                        initialSlide: 0,
                        spaceBetween: 0,
                      },

                      500: {
                        slidesPerView: 1,
                        centeredSlides: true,
                        initialSlide: 0,
                        spaceBetween: 0,
                      },

                      768: {
                        slidesPerView: 1.5,
                        centeredSlides: true,
                        initialSlide: 0,
                        spaceBetween: 54,
                      },
                      1024: {
                        slidesPerView: 2.5,
                        centeredSlides: true,
                        initialSlide: 1,
                      },
                    }}
                    onSwiper={(swiper) => (swiperRef.current = swiper)} // store instance
                    onSlideChange={(swiper) => {
                      // update text when slide changes
                      setCurrentIndex(swiper.realIndex);
                    }}
                  >
                    {galleryItems?.map((item, index) => (
                      <SwiperSlide key={`desktop-${index}`}>
                        <div className='px-4'>
                          <img
                            src={item?.images}
                            className='w-full h-full object-cover'
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=' block md:hidden '>
        <div
          className={`bg-custom-beige py-4 sm:p-8 transition-all duration-1000 delay-200  ${
            isVisible
              ? 'animate-in fade-in slide-in-from-bottom-8'
              : 'opacity-0'
          }`}
        >
          <div className='flex items-center justify-between '>
            <div className='flex-1 text-center'>
              <h3 className='text-xl sm:text-2xl md:text-3xl text-gray-900 mb-2'>
                {current.title}
              </h3>
              <p className='text-xs sm:text-sm text-gray-600'>
                {current.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

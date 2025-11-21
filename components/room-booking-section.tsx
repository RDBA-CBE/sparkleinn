'use client';

import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const rooms = [
  {
    id: 1,
    name: 'Double Room',
    price: '₹4500',
    area: '200m2',
    persons: '1-3 person',
    image: '/doubleroom.png',
    description:
      'Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.',
  },
  {
    id: 2,
    name: 'King Suite Room',
    price: '₹6000',
    area: '70m2',
    persons: '1-2 person',
    image: '/king-room.png',
    description:
      'Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.',
  },
  {
    id: 3,
    name: 'Queen Suite Room',
    price: '₹5500',
    area: '150m2',
    persons: '1-3 person',
    image: '/queen-room.png',
    description:
      'Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.',
  },
  {
    id: 4,
    name: 'Suite Room',
    price: '₹7000',
    area: '250m2',
    persons: '2-4 person',
    image: '/suite-room.png',
    description:
      'Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.',
  },
];

export default function RoomBookingSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section ref={ref} className='w-full bg-white py-12 sm:py-16 md:py-24 px-4'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-wrap gap-6 md:gap-10 mb-16'>
          {/* Left Column – 33% */}
          <div
            className={`w-full md:w-[30%] flex flex-col justify-start transition-all duration-1000 ${
              isVisible
                ? 'animate-in fade-in slide-in-from-left-8'
                : 'opacity-0'
            }`}
          >
            <h2 className='text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight text-pretty'>
              Book your room & enjoy the comfort
            </h2>
          </div>

          {/* Right Column – 66% */}
          <div
            className={`w-full md:w-[66%] flex flex-col justify-start gap-4 transition-all duration-1000 ${
              isVisible
                ? 'animate-in fade-in slide-in-from-right-8'
                : 'opacity-0'
            }`}
          >
            <p className='text-gray-600 leading-relaxed text-base'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eius modinis tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p className='text-gray-600 leading-relaxed text-base'>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui.
            </p>
          </div>
        </div>

        <div className='flex flex-wrap'>
          {/* Left Sidebar - Location Map */}
          {/* Left Sidebar - Location Map */}
          <div
            className={`w-full md:w-[33%] flex flex-col items-center justify-start transition-all duration-1000 ${
              isVisible
                ? 'animate-in fade-in slide-in-from-left-8'
                : 'opacity-0'
            }`}
          >
            {/* FIXED IMAGE CONTAINER */}
            <div className='w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 flex items-center justify-center relative mb-6'>
              <img
                src='/vector-image.png'
                alt='Icon Description'
                className='w-full h-full object-contain opacity-70'
              />
            </div>
          </div>

          {/* Right Content - Room Grid */}
          <div className='w-full md:w-[66%]'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8'>
              {rooms.map((room, index) => (
                <div
                  key={room.id}
                  className={`transition-all duration-500 ${
                    isVisible
                      ? 'animate-in fade-in scale-100'
                      : 'opacity-0 scale-95'
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
                  }}
                >
                  {/* Image */}
                  <div className='relative w-full h-64 mb-4 group'>
                    <img
                      src={room.image || '/placeholder.svg'}
                      alt={room.name}
                      className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
                    />

                    <div className='absolute bottom-4 bg-[#F7F4EE] px-6 py-3 shadow-sm ' style={{left:'-10px'}}>
                      <p className='text-[#5A5A5A] font-light tracking-wide'>
                        from{' '}
                        <span className='font-serif font-[500] text-gray-900'>
                          {room.price}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className='text-2xl text-gray-900 mb-2'>{room.name}</h3>
                  <p className='text-sm text-gray-600 mb-3'>
                    {room.area} / {room.persons}
                  </p>
                  <p className='text-gray-600 text-sm leading-relaxed'>
                    {room.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

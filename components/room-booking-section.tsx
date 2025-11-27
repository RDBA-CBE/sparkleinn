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
        {/* TOP HEADING + TEXT */}
        <div className='flex flex-col lg:flex-row gap-12 items-start'>
          {/* LEFT heading / text (auto responsive width) */}
          <div
            className={`flex-1 lg:flex-[0.35] flex justify-center transition-all duration-1000  ${
              isVisible
                ? 'animate-in fade-in slide-in-from-left-8'
                : 'opacity-0'
            }`}
          >
            <h2 className='text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight text-pretty'>
              Book your room & enjoy the comfort
            </h2>
          </div>

          {/* RIGHT text column */}
          <div
            className={`flex-1 md:flex-[0.65] flex flex-col gap-4 transition-all duration-1000 mb-15 ${
              isVisible
                ? 'animate-in fade-in slide-in-from-right-8'
                : 'opacity-0'
            }`}
          >
            <p className='text-gray-600 leading-relaxed'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eius modinis tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p className='text-gray-600 leading-relaxed'>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui.
            </p>
          </div>
        </div>

        {/* MAIN LAYOUT (MAP + ROOM GRID) */}
        <div className='flex flex-col lg:flex-row gap-12 items-start'>
          {' '}
          {/* ⬅ key fix */}
          {/* LEFT MAP */}
          <div
            className={`flex-1 lg:flex-[0.35] flex items-start justify-center
  transition-all duration-1000 
  ${isVisible ? 'animate-in fade-in slide-in-from-left-8' : 'opacity-0'}
  `}
          >
            {/* MAP IMAGE */}
            <div className='w-64 h-96 md:w-72 md:h-[450px] lg:w-80 lg:h-[520px]'>
              <img
                src='/vector-image.png'
                alt='Location'
                className='w-full h-full object-contain opacity-70'
              />
            </div>
          </div>
          {/* RIGHT ROOM GRID */}
          <div className='flex-1 lg:flex-[0.65]'>
            {' '}
            {/* same proportion, aligned top now */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-8'>
              {rooms.map((room, index) => (
                <div
                  key={room.id}
                  className={`transition-all duration-500 ${
                    isVisible
                      ? 'animate-in fade-in scale-100'
                      : 'opacity-0 scale-95'
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 120}ms` : '0ms',
                  }}
                >
                  {/* IMAGE */}
                  <div className='relative w-full h-64 mb-4 group'>
                    <img
                      src={room.image}
                      className='w-full h-full object-cover group-hover:scale-105 transition duration-300'
                    />

                    <div className='absolute bottom-4 left-0 bg-[#F7F4EE] px-6 py-2 shadow-sm'>
                      <p className='text-[#5A5A5A] text-sm'>
                        from{' '}
                        <span className='font-serif text-xl text-gray-900'>
                          ₹{room.price}
                        </span>
                      </p>
                    </div>
                  </div>

                  <h3 className='text-2xl text-gray-900'>{room.name}</h3>
                  <p className='text-sm text-gray-600 mb-2'>
                    {room.area} / {room.persons}
                  </p>
                  <p className='text-gray-600 text-sm'>{room.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

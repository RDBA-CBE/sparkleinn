'use client';

import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function StandardDoubleRoom() {
  const images = [
    '/rooms/standard-double-room/img1.webp',
    '/rooms/standard-double-room/img2.webp',
    '/rooms/standard-double-room/img3.webp',
  ];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [open, setOpen] = useState(null);
  const roomFacilities = [
    'Comfortable bed with premium mattress',
    'Fresh linens & pillows',
    'Bedside table',
    'Wardrobe / closet with hangers',
    'Writing desk & chair',
    'Luggage rack',
    'LED / Smart TV with satellite channels',
    'Complimentary breakfast',
    'Complimentary bottled water',
    'Room service menu',
    '24/7 power supply',
  ];

  const bathroomFacilities = [
    'Hot & cold running water',
    'Shower',
    'Bath towels & hand towels',
    'Toiletries (soap, shampoo, conditioner)',
    'Shaving mirror',
  ];

  return (
    <main>
      <Header />

      <section className='bg-white w-full'>
        <div className='max-w-7xl mx-auto px-4 py-16'>
          <nav aria-label='Breadcrumb' className='mb-4'>
            <ol className='flex items-center text-[21px] text-gray-500 gap-2'>
              <li>
                <Link href='/' className='hover:text-gray-700 transition'>
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href='/rooms' className='hover:text-gray-700 transition'>
                  Rooms
                </Link>
              </li>
              <li>/</li>
              <li className='text-gold-600 font-medium'>
                Standard Double Room
              </li>
            </ol>
          </nav>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
            {/* LEFT */}
            <div>
              {/* Main Image */}
              <div className='bg-gray-50 rounded-lg p-4 mb-4'>
                <img
                  src={activeImage}
                  className='w-full h-[420px] rounded-lg object-cover cursor-pointer'
                />
              </div>

              {/* Thumbnails */}
              <div className='flex gap-4'>
                {images.map((img, i) => (
                  <button
                    key={i}
                    type='button'
                    onClick={() => setActiveImage(img)}
                    className={`border rounded-lg p-1 transition cursor-pointer ${
                      activeImage === img
                        ? 'border-yellow-600'
                        : 'border-gray-200'
                    }`}
                  >
                    <img src={img} className='w-24 h-24 object-cover rounded' />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className='space-y-6 md:sticky md:top-24'>
              <h1 className='font-bold  mb-6'>
                Standard Double Room
              </h1>

              <p className='text-gold-600 text-[17px] font-[600]'>
                <strong>Tariff: ₹2599 + Taxes | Complimentary breakfast</strong>
              </p>
              {/* <div className="flex flex-wrap gap-4 mt-4">
                {[
                  "/rooms/adult.svg",
                  "/rooms/child.svg",
                  "/rooms/breakfast.svg",
                  "/rooms/wedding-hall.svg",
                  "/rooms/multicusine.svg",
                  "/rooms/conference-hall.svg",
                  "/rooms/pool.svg",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FAF8F3]"
                  >
                    <img src={src} alt="" className="w-5 h-5" />
                  </div>
                ))}
              </div> */}
              <p className='text-gray-700 mb-4'>
                The Standard Double Room provides enhanced space, privacy and
                modern comforts. Perfect for couples and individual guests, it
                offers a calm and relaxing environment suitable for both
                business and leisure stays.
              </p>

              {/* <button className='bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-md font-semibold'>
                BOOK NOW
              </button> */}

              <div className=' py-1 space-y-4'>
                {/* Room Facilities */}
                <div className='border rounded-lg'>
                  <button
                    onClick={() => setOpen(open === 'room' ? null : 'room')}
                    className='w-full flex justify-between items-center px-4 py-3 font-bold accordion-title cursor-pointer'
                  >
                    Room Facilities
                    <span>{open === 'room' ? '−' : '+'}</span>
                  </button>

                  {open === 'room' && (
                    <ul className='grid grid-cols-1 lg:grid-cols-1 gap-1 px-4 pb-4'>
                      {roomFacilities.map((item) => (
                        <li key={item} className='flex items-center list-text'>
                          <span className='text-gold-600 text-xl mr-3'>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Bathroom Facilities */}
                <div className='border rounded-lg'>
                  <button
                    onClick={() => setOpen(open === 'bath' ? null : 'bath')}
                    className='w-full flex justify-between items-center px-4 py-3 font-bold accordion-title cursor-pointer'
                  >
                    Bathroom Facilities
                    <span>{open === 'bath' ? '−' : '+'}</span>
                  </button>

                  {open === 'bath' && (
                    <ul className='grid grid-cols-1 lg:grid-cols-1 gap-1 px-4 pb-4'>
                      {bathroomFacilities.map((item) => (
                        <li key={item} className='flex items-center list-text'>
                          <span className='text-gold-600 text-xl mr-3'>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <a
                href='tel:+914562274233'
                className='inline-flex items-center justify-center gap-2
             px-4 pt-3 pb-2 rounded-xl
             bg-[#c46016] text-[#FFFFFF]
             text-[18px] font-medium
             hover:bg-[#b3862f] transition'
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

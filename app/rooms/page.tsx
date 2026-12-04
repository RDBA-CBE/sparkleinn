'use client';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';

export default function RoomsPage() {
  return (
    <main>
      <Header />

      <section className='w-full pb-6 sm:pt-6 sm:pb-8 md:pt-14 md:pb-8 lg:pt-8 lg:pb-12'>
        <div className='max-w-6xl mx-auto mb-10 px-4'>
          <h1 className='font-bold text-center mb-6'>Our Rooms</h1>

          <p className='text-center text-gray-500 max-w-3xl mx-auto mb-12'>
            Experience luxury and comfort in our carefully curated room
            selections. Each room is designed to provide the perfect blend of
            elegance and functionality.
          </p>
        </div>
        <div className='bg-white my-8 py-20'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'>
            {[
              {
                href: '/rooms/standard-single-room',
                img: '/rooms/standard-single.webp',
                title: 'Standard Single',
                tariff: '₹2199 + Taxes',
                desc: 'Comfortable room with warm decor suitable for solo travelers who seek simplicity and convenience',
              },
              {
                href: '/rooms/standard-double-room',
                img: '/rooms/standard-double-room.webp',
                title: 'Standard Double',
                tariff: '₹2599 + Taxes',
                desc: 'Spacious room offering comfort, privacy and modern amenities, perfect for couples and guests.',
              },
              {
                href: '/rooms/deluxe-room',
                img: '/rooms/deluxe-room.webp',
                title: 'Deluxe Room',
                tariff: '₹2999 + Taxes',
                desc: 'Enhanced space, elegant interiors and premium comforts for relaxation, perfect for 1 - 3 guests.',
              },
              {
                href: '/rooms/junior-suite-room',
                img: '/rooms/junior-suite-room.webp',
                title: 'Junior Suite Room',
                tariff: '₹3299 + Taxes',
                desc: 'Accommodates up to four guests, ideal for small families or couples seeking luxury and functionality.',
              },
              {
                href: '/rooms/suite-room',
                img: '/rooms/suite-room.webp',
                title: 'Suite Room',
                tariff: '₹3699 + Taxes',
                desc: 'Spacious room with refined decor, premium amenities and exceptional comfort for 1 - 3 guests.',
              },
            ].map((room, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, rotate: 0.5 }}
                className='bg-[#faf7f2] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition'
              >
                <Link href={room.href}>
                  <motion.img
                    src={room.img}
                    className='w-full h-[220px] object-cover'
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                </Link>

                <div className='p-6'>
                  <Link href={room.href}>
                    <h3 className='font-bold mb-2'>{room.title}</h3>
                  </Link>

                  <p className='text-sm text-gold-600 font-bold mb-3'>
                    <strong>Tariff: {room.tariff}</strong>
                  </p>

                  <p className='text-gray-600 text-sm leading-relaxed'>
                    {room.desc}
                  </p>

                  <div className='mt-4 flex items-center justify-between w-full'>
                    <Link
                      href={room.href}
                      className='inline-flex text-[#b3862f] items-center gap-2 hover:text-[#9C8468] transition'
                    >
                      Read More <span>→</span>
                    </Link>

                    <a
                      href='tel:+914562274233'
                      className='px-4 pt-3 pb-2 rounded-full bg-[#c46016] text-[#FFFFFF] text-sm font-medium hover:bg-[#6f3610] transition'
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

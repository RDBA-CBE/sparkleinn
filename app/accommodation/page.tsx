'use client';
import Header from '@/components/header';
import Footer from '@/components/footer';
import TestimonialsSection from '@/components/testimonials-section';
import { motion } from 'framer-motion';

// export const metadata = {
//   title: 'Accommodation - Sparkle Inn',
//   description: 'Explore our accommodation options and booking information',
// };

export default function AccommodationPage() {
  return (
    <main>
  <Header />

  <section className='mt-12 pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-8 lg:pb-12'>
    
    {/* Hero */}
    <div
      
      className='max-w-6xl mx-auto mb-12 px-4'
    >
      <h1 className='font-bold text-center mb-6'>Accommodation</h1>

      <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed mb-16'>
        Each room at Sparkle Inn features soothing interiors, ergonomic
        layouts and modern amenities to support both short stays and
        extended visits. Whether travelling solo, as a couple or with
        family, our rooms offer the right balance of comfort and
        convenience.
      </p>
    </div>

    {/* Amenities Section */}
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className='relative py-24 bg-cover bg-center'
      style={{
        backgroundImage: "url('/accommodation/room-features.webp')",
      }}
    >
      <div className='absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/30'></div>

      <div className='relative max-w-6xl mx-auto px-4'>
        <h2 className='amenities-title text-center text-white mb-16'>
          Room Features & Amenities
        </h2>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-14'>
          {[
            {
              icon: '/accommodation/wifi.svg',
              text: 'High-speed Wireless Internet Access',
            },
            {
              icon: '/accommodation/led-television.svg',
              text: 'Large LED Television in all Rooms',
            },
            {
              icon: '/accommodation/international-tv.svg',
              text: 'International TV & Movie Channels',
            },
            // {
            //   icon: '/accommodation/tea-coffee.svg',
            //   text: 'Complimentary Tea & Coffee',
            // },
            { icon: '/accommodation/room-safe.svg', text: 'In-room Safe' },
            {
              icon: '/accommodation/24hr-security.svg',
              text: '24-hour Security',
            },
            {
              icon: '/accommodation/concierge-service.svg',
              text: 'Concierge Service',
            },
            {
              icon: '/accommodation/laundry.svg',
              text: 'Laundry & Dry Cleaning Service',
            },
            // {
            //   icon: '/accommodation/pool.svg',
            //   text: 'Temperature-controlled Pool',
            // },
            {
              icon: '/accommodation/non-smoking-rooms.svg',
              text: 'Non-smoking Rooms & Suites',
            },
            {
              icon: '/accommodation/car-parking.svg',
              text: 'Car Parking Space Available',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className='flex items-start gap-5'
            >
              <div className='flex items-center gap-5'>
                <div className='w-14 h-14 rounded-full bg-gold-600 flex items-center justify-center flex-shrink-0'>
                  <img
                    src={item.icon}
                    alt=''
                    className='w-7 h-7 object-contain'
                  />
                </div>

                <p className='amenity-text text-white opacity-80 text-base leading-relaxed'>
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>

    {/* Booking Information Panel */}
    <div className='bg-white mx-auto px-4 sm:px-6 lg:px-8 pt-20'>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.01 }}
        className='max-w-6xl mx-auto bg-cream rounded-2xl shadow-xl p-10 border-l-4 border-gold-600'
      >
        <h2 className='font-bold mb-6'>
          Booking Information
        </h2>

        <p className='text-gray-700 mb-4 leading-relaxed text-lg'>
          Each room at Sparkle Inn features soothing interiors, ergonomic
          layouts and modern amenities to support both short stays and
          extended visits. Whether travelling solo, as a couple or with
          family, our rooms offer the right balance of comfort and
          convenience.
        </p>

        <p className='text-gray-700 leading-relaxed text-lg'>
          For special requests or group bookings, please contact our
          reservation team at {' '}
          <span className='text-gold-600 font-semibold'>
            <a href='mailto:info@sparekleinn.com'>info@sparekleinn.com</a>
          </span>
          or call our front desk for personalized assistance.
        </p>
      </motion.div>
    </div>

    <TestimonialsSection />
  </section>

  <Footer />
</main>
  );
}

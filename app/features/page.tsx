'use client';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
export default function FacilitiesPage() {
  return (
    <main>
      <Header />

      <section className='mt-12pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-8 lg:pb-12'>
        <div className='max-w-6xl mx-auto mb-12 px-4'>
          <h1 className='font-bold text-center mb-6'>Features</h1>
          <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed font-bold'>
            <strong>Everything You Need. Thoughtfully Delivered</strong>
          </p>
          <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed mb-16'>
            With well-maintained spaces, modern amenities and thoughtful
            services, we cater to the needs of business travellers, families and
            event guests to create a seamless stay experience.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className='relative py-24 bg-cover bg-center'
          style={{ backgroundImage: "url('/features/key-features.webp')" }}
        >
          {/* Gradient overlay */}
          <div className='absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/30'></div>

          <div className='relative max-w-6xl mx-auto px-4'>
            {/* Title Animation */}
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className='amenities-title-1 font-bold text-center text-white mb-6'
            >
              Key Features
            </motion.h2>

            {/* Subtitle Animation */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className='amenity-text text-white opacity-80 text-base leading-relaxed text-center mb-10'
            >
              Every feature is curated to make your stay or gathering effortless
              and enjoyable
            </motion.p>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-15 gap-y-10'>
              {[
                {
                  icon: '/features/car-parking.svg',
                  text: 'Ample Car Parking',
                },
                {
                  icon: '/features/wifi.svg',
                  text: 'Complimentary high-speed Wi-Fi',
                },
                {
                  icon: '/features/resturant.svg',
                  text: 'Fine Dining Restaurant Serving South Indian, North Indian, Chinese and Continental Cuisine',
                },
                {
                  icon: '/features/hall.svg',
                  text: 'Spacious Banquet Hall for Weddings, Conferences and Events',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className='flex items-center gap-5'
                >
                  {/* Icon */}
                  <div className='w-14 h-14 rounded-full bg-gold-600 flex items-center justify-center flex-shrink-0'>
                    <img
                      src={item.icon}
                      alt=''
                      className='w-7 h-7 object-contain'
                    />
                  </div>

                  {/* Text */}
                  <p className='amenity-text text-white opacity-80 text-base leading-relaxed'>
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        <div className='bg-white mx-auto px-4 sm:px-6 lg:px-8 py-20'>
          <div className='max-w-6xl mx-auto'>
            {/* Section 2 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 '>
                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/banquet-hall.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>

                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Banquet Hall & Ambience</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    A versatile venue for weddings, conferences and grand events
                    to celebrate, connect and create memories.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Spacious, well-designed, pillar-less hall
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Elegant interiors with modern decor
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Air-conditioned environment
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Flexible seating arrangements
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>Ideal
                      for weddings, corporate events and social gatherings
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Section 3 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16'>
                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Audio-Visual Technology</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    Advanced technology for impactful events and meetings
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      High-quality sound system
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Wireless microphones
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Podium / lectern
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      High-speed Wi-Fi connectivity
                    </li>
                  </ul>
                </div>

                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/Audio-Visual Technology.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>
              </div>
            </motion.div>

            {/* Section 4 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 '>
                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/Food & Beverage Services.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>

                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Food & Beverage Services</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    Our in-house catering team delivers thoughtfully curated
                    menus to suit every event. From traditional favourites to
                    contemporary cuisine, we ensure every meal is served fresh,
                    flavourful and perfectly timed.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      In-house catering services
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Customized menu options
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      South Indian, North Indian and Continental cuisine
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Live food counters (on request)
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Tea and coffee breaks for meetings and conferences
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Section 5 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 '>
                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Wedding & Event Support</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    From planning to execution, Sparkle Inn offers dedicated
                    event support to bring your special moments to life.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Bridal room / green room
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>Stage
                      and mandap setup
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Floral and theme décor (on request)
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>Event
                      planning assistance
                    </li>
                  </ul>
                </div>

                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/Wedding & Event Support.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>
              </div>
            </motion.div>

            {/* Section 6 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 '>
                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/restaurant.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>

                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Restaurant</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    Our restaurant blends elegant interiors with a relaxed
                    atmosphere, making it ideal for family dining, business
                    meals and group gatherings.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Ambience & experience
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Elegant and comfortable seating
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Air-conditioned dining area
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Family-friendly atmosphere
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Ideal for casual dining, business meals and group
                      gatherings
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Section 7 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16'>
                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Cuisines Offered</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    From regional classics to global favourites, our diverse
                    menu features a carefully curated selection of cuisines to
                    satisfy every palate.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>South
                      Indian
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      North Indian
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Chinese
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Continental
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Tandoor & BBQ specialties
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Vegetarian and non-vegetarian delicacies
                    </li>
                  </ul>
                </div>

                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/Cuisines Offered.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>
              </div>
            </motion.div>

            {/* Section 8 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg mb-16'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16'>
                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/Restaurant Timings.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>

                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Restaurant Timings</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    Enjoy delicious meals throughout the day with convenient
                    dining hours designed to suit your schedule.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      <strong>Breakfast:</strong> 7:00 AM - 10:30 AM
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      <strong>Lunch:</strong> 12:00 PM - 3:30 PM
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      <strong>Dinner:</strong> 7:00 PM - 11:00 PM
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Section 9 */}
            <div className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16'>
                <div className='flex flex-col justify-center'>
                  <h2 className='font-bold mb-4'>Additional Services</h2>
                  <p className='text-gray-700 leading-relaxed mb-4'>
                    Thoughtful services beyond accommodation and dining.
                  </p>
                  <ul className='pl-5 text-gray-700 space-y-2'>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>Room
                      service
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Takeaway & delivery (where applicable)
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Banquet and group dining arrangements
                    </li>
                    <li>
                      {' '}
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      Outdoor catering for various events
                    </li>
                  </ul>
                </div>

                <div className='relative w-full aspect-[4/3]'>
                  <img
                    src='/features/Additional Services.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

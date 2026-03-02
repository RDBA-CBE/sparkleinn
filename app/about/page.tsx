// import Header from '@/components/header';
// import Footer from '@/components/footer';

// export default function AboutPage() {
//   return (
//     <main>
//       <Header />

//       <section className='py-20'>
//         <div className='max-w-6xl mx-auto mb-12 px-4'>
//           <h1 className='text-4xl md:text-5xl  font-bold text-center mb-10'>
//             Aboutss
//           </h1>

//           <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed mb-16'>
//             Sparkle Inn is a trusted business hotel in Sivakasi, that offers a
//             perfect balance of luxury, comfort and affordability. Ideal for
//             business travellers, families and pilgrims, the hotel delivers warm
//             service and contemporary amenities to ensure every stay is smooth,
//             relaxing and memorable.
//           </p>
//         </div>

//         <div className= 'bg-white mx-auto px-4 sm:px-6 lg:px-8 py-20'>
//           <div className='max-w-6xl mx-auto'>

//             {/* Section 1 */}
//             <div className='bg-custom-light p-10 rounded-2xl shadow-lg mb-16'>
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
//               <div className='flex flex-col justify-center'>
//                 <h2 className='text-2xl md:text-3xl  font-bold mb-4'>
//                   Dedicated to warm and reliable hospitality
//                 </h2>
//                 <p className='text-gray-700 leading-relaxed'>
//                   At Sparkle Inn, guest comfort is our priority. With a strong
//                   focus on cleanliness, safety and attentive service, we create
//                   a welcoming environment where guests can unwind and feel well
//                   cared for. Our courteous staff and intuitive services ensure a
//                   hassle-free experience from check-in to check-out.
//                 </p>
//               </div>

//               <div className='relative w-full aspect-[4/3]'>
//                 <img
//                   src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
//                   className='absolute inset-0 w-full h-full object-cover rounded-2xl'
//                 />
//               </div>
//             </div>
//             </div>

//             {/* Section 2 */}
//             <div className='bg-custom-light p-10 rounded-2xl shadow-lg mb-16'>
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
//               <div className='relative w-full aspect-[4/3]'>
//                 <img
//                   src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
//                   className='absolute inset-0 w-full h-full object-cover rounded-2xl'
//                 />
//               </div>

//               <div className='flex flex-col justify-center'>
//                 <h2 className='text-2xl md:text-3xl  font-bold mb-4'>
//                   A convenient stay in the heart of Sivakasi
//                 </h2>
//                 <p className='text-gray-700 leading-relaxed'>
//                   Located just 100 meters from Sivakasi Bus Stop, 2 km from
//                   Sivakasi Railway Station and 52 km from Madurai Airport,
//                   Sparkle Inn offers excellent connectivity for both business
//                   and leisure travellers. Its strategic location also places
//                   guests close to key spiritual landmarks and popular picnic
//                   spots, making it an ideal base for exploration and
//                   professional commitments alike.
//                 </p>
//               </div>
//             </div>
//             </div>

//             {/* Section 3 */}
//             <div className='bg-custom-light p-10 rounded-2xl shadow-lg mb-16'>
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
//               <div className='flex flex-col justify-center'>
//                 <h2 className='text-2xl md:text-3xl  font-bold mb-4'>
//                   Comfort meets functionality
//                 </h2>
//                 <p className='text-gray-700 leading-relaxed'>
//                   Designed with modern sensibilities and practical layouts,
//                   Sparkle Inn features thoughtfully curated spaces that balance
//                   style and comfort. Whether you are visiting Sivakasi for work,
//                   leisure or spiritual travel, Sparkle Inn promises a stay
//                   defined by reliability, convenience and genuine hospitality.
//                 </p>
//               </div>

//               <div className='relative w-full aspect-[4/3]'>
//                 <img
//                   src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
//                   className='absolute inset-0 w-full h-full object-cover rounded-2xl'
//                 />
//               </div>
//             </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }
'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
export default function AboutPage() {
  return (
    <main>
      <Header />

      <section className='w-full mt-12pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-8 lg:pb-12'>
        {/* Page Intro */}
        <div className='max-w-6xl mx-auto px-4 text-center mb-12 md:mb-20'>
          <h1 className='font-bold text-center mb-6'>About</h1>

          <p className='text-gray-700 max-w-3xl mx-auto leading-relaxed'>
            Sparkle Inn is a trusted business hotel in Sivakasi, that offers a
            perfect balance of luxury, comfort and affordability. Ideal for
            business travellers, families and pilgrims, the hotel delivers warm
            service and contemporary amenities to ensure every stay is smooth,
            relaxing and memorable.
          </p>
        </div>

        <div className='bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
          <div className='max-w-6xl mx-auto space-y-12 md:space-y-16'>
            {/* Section 1 */}
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center'>
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className='font-bold mb-4'>
                    Dedicated to Warm and Reliable Hospitality
                  </h2>
                  <p className='text-gray-700 leading-relaxed'>
                    At Sparkle Inn, guest comfort is our priority. With a strong
                    focus on cleanliness, safety and attentive service, we
                    create a welcoming environment where guests can unwind and
                    feel well cared for. Our courteous staff and intuitive
                    services ensure a hassle-free experience from check-in to
                    check-out.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className='relative aspect-[4/3] w-full'
                >
                  <img
                    src='/about/img1.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                    alt=''
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center'>
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className='relative aspect-[4/3] w-full md:order-1 order-2'
                >
                  <img
                    src='/about/img2.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                    alt=''
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className='md:order-2 order-1'
                >
                  <h2 className='font-bold mb-4'>
                    A Convenient Stay in the Heart of Sivakasi
                  </h2>
                  <p className='text-gray-700 leading-relaxed'>
                    Located just 100 meters from Sivakasi Bus Stop, 2 km from
                    Sivakasi Railway Station and 52 km from Madurai Airport,
                    Sparkle Inn offers excellent connectivity for both business
                    and leisure travellers. Its strategic location also places
                    guests close to key spiritual landmarks and popular picnic
                    spots, making it an ideal base for exploration and
                    professional commitments alike.
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Section 3 */}
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className='bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg'
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center'>
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className='font-bold mb-4'>
                    Comfort Meets Functionality
                  </h2>
                  <p className='text-gray-700 leading-relaxed'>
                    Designed with modern sensibilities and practical layouts,
                    Sparkle Inn features thoughtfully curated spaces that
                    balance style and comfort. Whether you are visiting Sivakasi
                    for work, leisure or spiritual travel, Sparkle Inn promises
                    a stay defined by reliability, convenience and genuine
                    hospitality.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className='relative aspect-[4/3] w-full'
                >
                  <img
                    src='/about/img3.webp'
                    className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                    alt=''
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

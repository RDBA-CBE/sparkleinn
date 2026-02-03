import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AboutPage() {
  return (
    <main>
      <Header />

      <section className='py-20'>
        <div className='max-w-6xl mx-auto mb-12 px-4'>
          <h1 className='text-4xl md:text-5xl font-serif font-bold text-center mb-10'>
            About
          </h1>

          <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed mb-16'>
            Sparkle Inn is a trusted business hotel in Sivakasi, that offers a
            perfect balance of luxury, comfort and affordability. Ideal for
            business travellers, families and pilgrims, the hotel delivers warm
            service and contemporary amenities to ensure every stay is smooth,
            relaxing and memorable.
          </p>
        </div>

        <div className='bg-white mx-auto px-4 sm:px-6 lg:px-8 py-12'>
          <div className='max-w-6xl mx-auto'>

            {/* Section 1 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Dedicated to warm and reliable hospitality
                </h2>
                <p className='text-gray-700 leading-relaxed'>
                  At Sparkle Inn, guest comfort is our priority. With a strong
                  focus on cleanliness, safety and attentive service, we create
                  a welcoming environment where guests can unwind and feel well
                  cared for. Our courteous staff and intuitive services ensure a
                  hassle-free experience from check-in to check-out.
                </p>
              </div>

              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>

              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  A convenient stay in the heart of Sivakasi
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
              </div>
            </div>

            {/* Section 3 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Comfort meets functionality
                </h2>
                <p className='text-gray-700 leading-relaxed'>
                  Designed with modern sensibilities and practical layouts,
                  Sparkle Inn features thoughtfully curated spaces that balance
                  style and comfort. Whether you are visiting Sivakasi for work,
                  leisure or spiritual travel, Sparkle Inn promises a stay
                  defined by reliability, convenience and genuine hospitality.
                </p>
              </div>

              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

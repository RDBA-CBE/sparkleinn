import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata = {
  title: 'Accommodation - Sparkle Inn',
  description: 'Explore our accommodation options and booking information',
};

export default function AccommodationPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className='bg-white w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
          <h1 className='text-4xl font-serif font-bold text-gray-900 text-center '>
            Accommodation
          </h1>

          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20'>
            {/* Image + Features */}
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20'>
              <img
                src='/king-room.png'
                alt='Premium room'
                className='rounded-2xl shadow-xl w-full object-cover'
              />

              <div>
                <h2 className='text-3xl font-serif font-bold text-gray-900 mb-6'>
                  Room Features & Amenities
                </h2>
                <ul className='space-y-3 text-gray-700'>
                  {[
                    'Premium Bedding',
                    'Modern En-Suite Bathroom',
                    'High-Speed Wi-Fi',
                    'Air Conditioning',
                    'Smart TV',
                    'Work Desk',
                    'Minibar',
                    '24/7 Room Service',
                  ].map((item) => (
                    <li key={item} className='flex items-center text-lg'>
                      <span className='text-gold-600 text-xl mr-3'>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Booking Information Panel */}
            <div className='bg-cream rounded-2xl shadow-xl p-10 border-l-4 border-gold-600'>
              <h2 className='text-3xl font-serif font-bold text-gray-900 mb-6'>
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
                reservation team at
                <span className='text-gold-600 font-semibold'>
                  {' '}
                  contact@sparkle.com{' '}
                </span>
                or call our front desk for personalized assistance.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

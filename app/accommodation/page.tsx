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
      <section className="pt-10 pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-20 lg:pb-12">
        <div className='max-w-6xl mx-auto mb-12 px-4'>
          <h1 className='text-4xl md:text-5xl font-heading font-bold text-center mb-10'>
            Accommodation
          </h1>

          <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed mb-16'>
            Sparkle Inn is a trusted business hotel in Sivakasi, that offers a
            perfect balance of luxury, comfort and affordability. Ideal for
            business travellers, families and pilgrims, the hotel delivers warm
            service and contemporary amenities to ensure every stay is smooth,
            relaxing and memorable.
          </p>
        </div>

        <div
          className="relative py-24 bg-cover bg-center"
          style={{ backgroundImage: "url('/banner.png')" }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/30"></div>


          <div className="relative max-w-6xl mx-auto px-4">
            <h2 className="amenities-title text-3xl md:text-4xl text-center text-white mb-16">
              Room Features & Amenities
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-14">
              {[
                { icon: '/icons/wifi.png', text: 'High-speed wireless internet access' },
                { icon: '/icons/television.png', text: 'Large LED television in all rooms' },
                { icon: '/icons/movie.png', text: 'International TV & movie channels' },
                { icon: '/icons/coffee-cup.png', text: 'Complimentary tea & coffee' },
                { icon: '/icons/shield.png', text: 'In-room safe' },
                { icon: '/icons/encrypted.png', text: '24-hour security' },
                { icon: '/icons/concierge.png', text: 'Concierge service' },
                { icon: '/icons/washing-machine.png', text: 'Laundry & dry cleaning service' },
                { icon: '/icons/pool.png', text: 'Temperature-controlled pool' },
                { icon: '/icons/no-smoking.png', text: 'Non-smoking rooms & suites' },
                { icon: '/icons/parked-car.png', text: 'Car parking space available' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-5">
                  {/* Icon */}
                  <div className="flex items-center gap-5">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-full bg-gold-600 flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.icon}
                        alt=""
                        className="w-7 h-7 object-contain"
                      />
                    </div>
                    {/* Text */}
                    <p className="amenity-text text-white opacity-80 text-base leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Booking Information Panel */}
        <div className='bg-white mx-auto px-4 sm:px-6 lg:px-8 py-20'>
          <div className='max-w-6xl mx-auto bg-cream rounded-2xl shadow-xl p-10 border-l-4 border-gold-600'><h2 className='text-3xl font-heading font-bold text-gray-900 mb-6'> Booking Information </h2>
            <p className='text-gray-700 mb-4 leading-relaxed text-lg'> Each room at Sparkle Inn features soothing interiors, ergonomic layouts and modern amenities to support both short stays and extended visits. Whether travelling solo, as a couple or with family, our rooms offer the right balance of comfort and convenience. </p>
            <p className='text-gray-700 leading-relaxed text-lg'> For special requests or group bookings, please contact our reservation team at
              <span className='text-gold-600 font-semibold'> {' '} contact@sparkle.com{' '} </span>
              or call our front desk for personalized assistance.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

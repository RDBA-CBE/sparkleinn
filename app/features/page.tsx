import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata = {
  title: 'Facilities - Sparkle Inn',
  description: 'Discover our world-class facilities and services',
};

export default function FacilitiesPage() {
  return (
    <main>
      <Header />
      <section className='bg-white w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
          <h1 className='text-4xl font-serif font-bold text-gray-900 text-center mb-12'>
            Our Facilities
          </h1>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-cream rounded-lg shadow-lg overflow-hidden'>
              <img
                src='/luxury-spa-lounge.jpg'
                alt='Spa Experience'
                className='w-full h-64 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-3'>
                  Spa Experience
                </h3>
                <p className='text-gray-700'>
                  Indulge in rejuvenating spa treatments and wellness programs
                  designed to refresh your body and mind.
                </p>
              </div>
            </div>
            <div className='bg-cream rounded-lg shadow-lg overflow-hidden'>
              <img
                src='/upscale-restaurant-dining.jpg'
                alt='Restaurant'
                className='w-full h-64 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-3'>
                  Fine Dining
                </h3>
                <p className='text-gray-700'>
                  Experience culinary excellence at our award-winning restaurant
                  featuring international and local cuisines.
                </p>
              </div>
            </div>
            <div className='bg-cream rounded-lg shadow-lg overflow-hidden'>
              <img
                src='/luxury-hotel-suite-room.jpg'
                alt='Lounge'
                className='w-full h-64 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-3'>
                  Lounge & Bar
                </h3>
                <p className='text-gray-700'>
                  Relax in our elegant lounge area with premium beverages and a
                  sophisticated ambiance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

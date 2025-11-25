import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata = {
  title: 'Rooms - Sparkle Inn',
  description: 'Explore our luxurious room options at Sparkle Inn',
};

export default function RoomsPage() {
  return (
    <main>
      <Header />
      <section className='bg-white w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
          <h1 className='text-4xl font-serif font-bold text-gray-900 text-center mb-12'>
            Our Rooms
          </h1>
          <p className='text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12'>
            Experience luxury and comfort in our carefully curated room
            selections. Each room is designed to provide the perfect blend of
            elegance and functionality.
          </p>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-cream rounded-lg shadow-lg overflow-hidden'>
              <img
                src='/luxury-hotel-double-room.jpg'
                alt='Double Room'
                className='w-full h-64 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-2'>
                  Double Room
                </h3>
                <p className='text-gray-600 mb-4'>200m2 / 1-3 person</p>
                <p className='text-gray-700'>
                  Experience comfort and elegance in our spacious double rooms
                  with premium amenities.
                </p>
              </div>
            </div>
            <div className='bg-cream rounded-lg shadow-lg overflow-hidden'>
              <img
                src='/luxury-hotel-king-suite.jpg'
                alt='King Suite'
                className='w-full h-64 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-2'>
                  King Suite Room
                </h3>
                <p className='text-gray-600 mb-4'>70m2 / 1-2 person</p>
                <p className='text-gray-700'>
                  Indulge in luxury with our exclusive king suite featuring
                  premium furnishings.
                </p>
              </div>
            </div>
            <div className='bg-cream rounded-lg shadow-lg overflow-hidden'>
              <img
                src='/luxury-hotel-queen-suite.jpg'
                alt='Queen Suite'
                className='w-full h-64 object-cover'
              />
              <div className='p-6'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-2'>
                  Queen Suite Room
                </h3>
                <p className='text-gray-600 mb-4'>85m2 / 1-2 person</p>
                <p className='text-gray-700'>
                  Relax and unwind in our queen suite rooms with modern comfort
                  and style.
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

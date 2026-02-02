import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata = {
  title: 'About - Sparkle Inn',
  description: 'Learn about Sparkle Inn, our history and values',
};

export default function AboutPage() {
  return (
    <main>
      <Header />
      <section className='bg-white w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
          <h1 className='text-4xl font-serif font-bold text-gray-900 text-center mb-12'>
            Explore Sparkle Inn: The trusted business hotel in Sivakasi
          </h1>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-2xl font-serif font-bold text-gray-900 mb-6'>
                Our Story
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                Sparkle Inn was founded with a vision to provide travelers with
                an exceptional hospitality experience. Our commitment to
                excellence and attention to detail has made us a trusted
                destination for luxury accommodation.
              </p>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                With years of experience in the hospitality industry, our team
                is dedicated to ensuring every guest enjoys a memorable stay
                filled with comfort and personalized service.
              </p>
              <p className='text-gray-700 leading-relaxed'>
                We believe in creating lasting impressions through exceptional
                service, elegant accommodations, and a warm welcome that makes
                every guest feel at home.
              </p>
            </div>
            <div className='bg-gradient-to-br from-gold-100 to-cream-100 rounded-lg p-4'>
              <img
                src='/elegant-hotel-lobby.png'
                alt='Hotel Lobby'
                className='w-full rounded-lg'
              />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

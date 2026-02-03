import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata = {
  title: 'Contact - Sparkle Inn',
  description: 'Get in touch with Sparkle Inn',
};

export default function ContactPage() {
  return (
    <main>
      <Header />
      <section className='bg-white w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
          <h1 className='text-4xl font-serif font-bold text-gray-900 text-center mb-12'>
            Contact Us
          </h1>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
            <div className='space-y-8'>
              <div className='bg-white rounded-lg shadow-lg p-8'>
                <h3 className='text-xl font-serif font-bold text-gray-900 mb-4'>
                  We’d love to hear from you.
                </h3>
                <p className='text-gray-700 mb-6 leading-relaxed'>
                  At Sparkle Inn, we focus on delivering a smooth, comfortable
                  and memorable experience. For directions, reservations or
                  special requests, simply get in touch, we’re here to ensure
                  your stay is comfortable, convenient and unforgettable.
                </p>
                <div className='space-y-4'>
                  <div>
                    <p className='text-sm font-medium text-gray-600 mb-1'>
                      Email
                    </p>
                    <p className='text-gray-900 font-medium'>
                      contact@sparkle.com
                    </p>
                  </div>
                  <div>
                    <p className='text-sm font-medium text-gray-600 mb-1'>
                      Phone
                    </p>
                    <p className='text-gray-900 font-medium'>
                      +1 (555) 123-4567
                    </p>
                  </div>
                  <div>
                    <p className='text-sm font-medium text-gray-600 mb-1'>
                      Address
                    </p>
                    <p className='text-gray-900 font-medium'>
                      123 Luxury Lane, Hotel District, City 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className='bg-white rounded-lg shadow-lg p-8'>
              <h3 className='text-xl font-serif font-bold text-gray-900 mb-6'>
                Contact Form
              </h3>
              <form className='space-y-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Name
                  </label>
                  <input
                    type='text'
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-600 focus:border-transparent outline-none'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Email
                  </label>
                  <input
                    type='email'
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-600 focus:border-transparent outline-none'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-600 focus:border-transparent outline-none'
                  ></textarea>
                </div>
                <button
                  type='submit'
                  className='w-full bg-gold-600 text-white font-medium py-2 rounded-lg hover:bg-gold-700 transition-colors'
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

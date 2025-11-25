import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  FacebookIcon,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className='w-full text-white'>
      <div className=' mx-auto'>
        <div className='flex flex-wrap pt-20 pb-8 px-4'>
          {/* About – 40% */}
          <div className='w-full md:w-1/2 lg:w-[37%] px-4 mb-10'>
            <h3 className='text-lg font-semibold mb-4'>About Sparkle Inn</h3>
            <p className='text-sm text-gray-600 leading-relaxed'>
              Duis aute hure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, isent in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </div>

          {/* Contact – 20% */}
          <div className='w-full md:w-1/2 lg:w-[21%] px-4 mb-10'>
            <h3 className='text-lg font-semibold mb-4'>Contact</h3>
            <ul className='space-y-3'>
              <li className='flex items-start gap-3 text-sm text-gray-600'>
                <MapPin size={16} className='mt-0.5 flex-shrink-0' />
                <span>100, Thirinmetru Street, Satur Road, Sweden</span>
              </li>
              <li className='flex items-center gap-3 text-sm text-gray-600'>
                <Phone size={16} />
                <span>+91 4562 276233</span>
              </li>
              <li className='flex items-center gap-3 text-sm text-gray-600'>
                <Mail size={16} />
                <span>sparkleinn35@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links – 20% */}
          <div className='w-full md:w-1/2 lg:w-[21%] px-4 mb-10'>
            <h3 className='text-lg font-semibold mb-4'>Quick Links</h3>
            <ul className='space-y-2'>
              {['About Us', 'Accommodation', 'Features', 'Contact Us'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href='#'
                      className='text-sm text-gray-600 hover:text-gray-600 transition-colors'
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social – 20% */}
          <div className='w-full md:w-1/2 lg:w-[21%] pl-3 pr-1 mb-10'>
            <h3 className='text-lg font-semibold mb-4'>Get Social</h3>
            <p className='text-sm text-gray-600 mb-4'>
              Follow us on social media and keep in touch with Sparkle Inn.
            </p>
            <div className='flex items-center gap-6'>
              <a
                href='https://instagram.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Instagram className='w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer' />
              </a>

              <a
                href='https://twitter.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Twitter className='w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer' />
              </a>

              <a
                href='https://facebook.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                <FacebookIcon className='w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer' />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='bg-black text-center text-sm text-gray-400 py-3'>
          <p>
            Copyright 2025 © Sparkle Inn. Concept by{' '}
            <a
              href='https://irepute.in/'
              target='_blank'
              rel='noopener noreferrer'
              className='text-gray-300 hover:text-white underline'
            >
              Repute
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

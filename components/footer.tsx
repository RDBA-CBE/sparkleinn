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
        <div className='flex flex-wrap pt-20 pb-8'>
          {/* About – 40% */}
          <div className='w-full md:w-[40%] px-4 mb-10'>
            <h3 className='text-lg font-semibold mb-4'>About Sparkle Inn</h3>
            <p className='text-sm text-gray-600 leading-relaxed'>
              Duis aute hure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, isent in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </div>

          {/* Contact – 20% */}
          <div className='w-full md:w-[20%] px-4 mb-10'>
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
          <div className='w-full md:w-[20%] px-4 mb-10'>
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
          <div className='w-full md:w-[20%] px-4 mb-10'>
            <h3 className='text-lg font-semibold mb-4'>Get Social</h3>
            <p className='text-sm text-gray-600 mb-4'>
              Follow us on social media and keep in touch with Sparkle Inn.
            </p>
            <div className='flex gap-4'>
              {[
                { icon: FacebookIcon },
                { icon: Instagram },
                { icon: Twitter },
              ].map(({ icon: Icon }, idx) => (
                <a
                  key={idx}
                  href='#'
                  className='w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors flex items-center justify-center'
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='bg-black text-center text-sm text-gray-400 py-3'>
          <p>Copyright 2025 © Sparkle Inn. Concept by Repute.</p>
        </div>
      </div>
    </footer>
  );
}

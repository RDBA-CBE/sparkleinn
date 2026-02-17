import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  FacebookIcon,
} from 'lucide-react';
import Link from 'next/link';

const footerLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Accommodation', href: '/accommodation' },
  { label: 'Features', href: '/features' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className='w-full text-white'>
      <div className='mx-auto mt-14 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[70px]'>
        <div className='flex flex-wrap pb-6'>
          {/* About – 34% */}
          <div className='w-full md:w-1/2 lg:w-[42%] mb-10 '>
            <h4 className='text-lg font-semibold mb-4'>About Sparkle Inn</h4>
            <p className='text-sm text-gray-600 leading-relaxed pr-8'>
              At Sparkle Inn, guest comfort is our priority. With a strong focus
              on cleanliness, safety and attentive service, we create a
              welcoming environment where guests can unwind and feel well cared
              for.
            </p>
          </div>

          {/* Contact – 21% */}
          <div className='w-full md:w-1/2 lg:w-[22%] mb-10'>
            <h4 className='text-lg font-semibold mb-4'>Contact</h4>
            <ul className='space-y-3 footer pr-4'>
              <li className='flex items-start gap-3 text-sm text-gray-600'>
                <MapPin size={36} />
                <span>
                  100, Sattur Rd, near Bus Stand, Kaliappa Nagar, Sivakasi,
                  Tamil Nadu 626123
                </span>
              </li>
              <li className='flex items-center gap-3 text-sm text-gray-600'>
                <Phone size={16} />
                <a
                  href='tel:+914562274233'
                  className='hover:text-gray-900 transition'
                >
                  04562 274 233
                </a>
              </li>

              <li className='flex items-center gap-3 text-sm text-gray-600'>
                <Mail size={16} />
                <a
                  href='mailto:sparkleinn33@gmail.com'
                  className='hover:text-gray-900 transition'
                >
                  sparkleinn33@gmail.com
                </a>
              </li>
              <li className='flex items-center gap-3 text-sm text-gray-600'>
                <Mail size={16} />
                <a
                  href='mailto:info@sparekleinn.com'
                  className='hover:text-gray-900 transition'
                >
                  info@sparekleinn.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links – 15% */}
          <div className='w-full md:w-1/2 lg:w-[16%] mb-10'>
            <h4 className='text-lg font-semibold mb-4'>Quick Links</h4>
            <ul className='space-y-2 footer'>
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className='hover:text-gold-600 transition'
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social – 20% */}
          <div className='w-full md:w-1/2 lg:w-[20%] mb-10 ml-auto'>
            <h4 className='text-lg font-semibold mb-4'>Get Social</h4>
            <p className='text-sm text-gray-600 mb-4'>
              Follow us on social media and keep in touch with Sparkle Inn.
            </p>

            <div className='flex items-center gap-6'>
              <Instagram className='w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer' />
              <Twitter className='w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer' />
              <FacebookIcon className='w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer' />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
      </div>
      <div className='bg-black py-3'>
        <div className='bg-black mx-auto px-4 sm:px-6 lg:px-[70px] text-center text-sm footer-text-copy'>
          <p className='footer-text-copy'>
            Copyright 2026 © Sparkle Inn. Concept by{' '}
            <a
              href='https://irepute.in/'
              target='_blank'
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

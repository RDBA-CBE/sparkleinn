'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'ACCOMMODATION', href: '/accommodation' },
];

const navItemsRight = [
  { label: 'ROOMS', href: '/rooms' },
  { label: 'FEATURES', href: '/features' },
  { label: 'CONTACT', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 bg-white border-b border-gold-200'>
      {/* Desktop Header */}
      <div className='hidden min-[851px]:flex justify-center items-center mx-auto px-4 sm:px-6 lg:px-8 py-4 relative' >


        {/* Left nav items */}
        <div className='flex items-center gap-6 header z-10'>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xs font-medium transition-colors ${
                pathname == item.href
                  ? 'text-gold-600 font-semibold'
                  : 'text-gray-700 hover:text-gold-600'
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Logo center */}
          <Link href='/' className='relative w-26 h-25 flex-shrink-0'>
            <Image
              src='/header-logo.png'
              alt='Sparkle Inn Logo'
              fill
              priority
              className='object-contain hover:opacity-90 transition-opacity duration-300'
            />
          </Link>

          {/* Right nav items */}
          {navItemsRight.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xs font-medium transition-colors ${
                pathname === item.href
                  ? 'text-gold-600 font-semibold'
                  : 'text-gray-700 hover:text-gold-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className='absolute flex justify-end hide-below-1440 pr-10 w-[100%]'>
          <Link
            href='mailto:sparkleinn33@gmail.com'
            className='text-gray-600 hover:text-amber-600 transition-colors duration-300 header'
          >
            sparkleinn33@gmail.com
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className='max-[850px]:flex hidden items-center justify-between px-4 sm:px-6 py-4'>
        <Link href='/' className='relative w-24 h-20 flex-shrink-0'>
          <Image
            src='/header-logo.png'
            alt='Sparkle Inn Logo'
            fill
            priority
            className='object-contain hover:opacity-90 transition-opacity duration-300'
          />
        </Link>

        <button onClick={() => setIsOpen(!isOpen)} className='text-gray-700'>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className='max-[850px]:block hidden bg-white border-t border-gold-200 px-6 py-4'>
          <div className='flex flex-col gap-4'>
            {[...navItems, ...navItemsRight].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-gold-600 font-semibold'
                    : 'text-gray-700 hover:text-gold-600'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
            href='mailto:sparkleinn33@gmail.com'
            className='text-gray-600 hover:text-amber-600 transition-colors duration-300 header'
          >
            sparkleinn33@gmail.com
          </Link>
          </div>
        </div>
      )}
    </header>
  );
}

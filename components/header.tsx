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
      <div className='relative hidden min-[851px]:block border-b border-gray-200'>
        {/* CENTERED NAV CONTAINER */}
        <div
          className='
    mx-auto max-w-7xl
    grid grid-cols-[1fr_auto_1fr]
    items-center
    px-6 lg:px-10
    py-4
  '
        >
          <div />

          {/* CENTER NAV + LOGO */}
          <div className='flex items-center justify-center gap-6 header'>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-xs font-medium tracking-widest transition-colors ${
                  pathname === item.href
                    ? 'text-gold-600 font-semibold'
                    : 'text-gray-700 hover:text-gold-600'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link href='/' className='relative w-24 h-16 mx-6 flex-shrink-0'>
              <Image
                src='/header-logo.png'
                alt='Sparkle Inn Logo'
                fill
                priority
                className='object-contain'
              />
            </Link>

            {navItemsRight.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-xs font-medium tracking-widest transition-colors ${
                  pathname === item.href
                    ? 'text-gold-600 font-semibold'
                    : 'text-gray-700 hover:text-gold-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div />
        </div>

        {/* FULL-WIDTH RIGHT EMAIL */}
        {/* FULL-WIDTH RIGHT EMAIL */}
        <div className='absolute inset-y-0 right-6 hidden xl:flex items-center'>
          <Link
            href='mailto:sparkleinn33@gmail.com'
            className='text-gray-600 hover:text-amber-600 transition-colors header'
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

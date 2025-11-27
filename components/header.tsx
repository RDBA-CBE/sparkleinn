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
      <div className='hidden min-[851px]:flex items-center mx-auto px-4 sm:px-6 lg:px-8 py-4'>
        <div className='flex-1'></div>

        {/* Left nav items */}
        <div className='flex items-center gap-8 header'>
          {navItems.map((item) => (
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

        <div className='flex-1 flex justify-end'>
          <Link
            href='mailto:sparkleinn33@gmail.com'
            className='text-gray-600 hover:text-amber-600 transition-colors duration-300 header-link'
          >
            sparkleinn33@gmail.com
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className='max-[850px]:flex hidden items-center justify-between px-4 sm:px-6 py-4'>
        <Link href='/' className='relative w-24 h-15 flex-shrink-0'>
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

            <p className='text-xs text-gray-600 mt-4'>contact@sparkle.com</p>
          </div>
        </div>
      )}
    </header>
  );
}

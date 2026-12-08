'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { usePathname } from 'next/navigation';

const BRAND_COLOR = 'lab(52.6563 38.2178 56.1301)';
const PHONE = '+91 80125 74233';
const PHONE_HREF = 'tel:+918012574233';
const EMAIL = 'info@sparekleinn.com';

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

function PhoneIcon() {
  return (
    <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border' style={{ color: BRAND_COLOR, borderColor: BRAND_COLOR }}>
      <Phone size={18} strokeWidth={1.8} aria-hidden='true' />
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => { setIsOpen(false); }, [pathname]);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const close = () => { if (media.matches) setIsOpen(false); };
    media.addEventListener('change', close);
    return () => media.removeEventListener('change', close);
  }, []);

  const renderNav = (items: typeof navItems, mobile = false) => items.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname === item.href ? 'page' : undefined}
      onClick={() => setIsOpen(false)}
      style={pathname === item.href ? { color: BRAND_COLOR } : undefined}
      className={`${mobile ? 'block py-2 text-sm' : 'whitespace-nowrap text-xs tracking-[0.14em] 2xl:tracking-widest'} font-medium text-gray-700 transition-colors hover:text-gold-600 focus-visible:outline-2 focus-visible:outline-offset-4`}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className='sticky top-0 z-50 w-full border-b border-gold-200 bg-white' onKeyDown={(event) => { if (event.key === 'Escape') setIsOpen(false); }}>
      {/* Desktop and laptop */}
      <div className='relative hidden w-full items-center justify-center px-4 py-3 lg:flex 2xl:px-8'>
        <nav aria-label='Main navigation' className='flex items-center justify-center gap-4 xl:gap-5 2xl:gap-6'>
          {renderNav(navItems)}
          <Link href='/' aria-label='Sparkle Inn home' className='relative mx-2 h-20 w-32 shrink-0 xl:h-24 xl:w-36 2xl:mx-5 2xl:w-40'>
            <Image src='/logo.webp' alt='Sparkle Inn Logo' fill priority sizes='(min-width: 1536px) 160px, (min-width: 1280px) 144px, 128px' className='object-contain' />
          </Link>
          {renderNav(navItemsRight)}
        </nav>
        <a href={PHONE_HREF} aria-label={`Call Sparkle Inn at ${PHONE}`} className='absolute right-4 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-gray-600 transition-colors hover:text-gold-600 2xl:right-8'>
          <PhoneIcon />
          <span className='hidden min-[1440px]:inline'>{PHONE}</span>
        </a>
      </div>

      {/* Mobile and tablet */}
      <div className='flex items-center justify-between px-4 py-2 sm:px-6 lg:hidden'>
        <Link href='/' aria-label='Sparkle Inn home' className='relative h-16 w-28 shrink-0 sm:h-20 sm:w-36'>
          <Image src='/header-logo.png' alt='Sparkle Inn Logo' fill priority sizes='(min-width: 640px) 144px, 112px' className='object-contain' />
        </Link>
        <div className='flex items-center gap-3 sm:gap-5'>
          <a href={PHONE_HREF} aria-label={`Call Sparkle Inn at ${PHONE}`} className='inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gray-700'>
            <PhoneIcon />
            <span className='hidden sm:inline'>{PHONE}</span>
          </a>
          <button type='button' aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} aria-controls='mobile-navigation' onClick={() => setIsOpen((open) => !open)} className='flex h-11 w-11 items-center justify-center text-gray-700'>
            {isOpen ? <X size={26} aria-hidden='true' /> : <Menu size={26} aria-hidden='true' />}
          </button>
        </div>
      </div>

      {/* Mobile and tablet dropdown */}
      {isOpen && (
        <nav id='mobile-navigation' aria-label='Mobile navigation' className='max-h-[calc(100dvh-81px)] overflow-y-auto border-t border-gold-200 bg-white px-6 py-4 lg:hidden'>
          <div className='flex flex-col gap-2'>
            {renderNav([...navItems, ...navItemsRight], true)}
            <div className='mt-2 flex flex-col gap-4 border-t border-gray-200 pt-4'>
              <a href={PHONE_HREF} className='flex items-center gap-3 text-sm font-medium text-gray-700'>
                <Phone size={18} style={{ color: BRAND_COLOR }} aria-hidden='true' />
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className='flex items-center gap-3 break-all text-sm text-gray-700'>
                <Mail size={18} className='shrink-0' style={{ color: BRAND_COLOR }} aria-hidden='true' />
                {EMAIL}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function RoomsPage() {
  return (
    <main>
      <Header />

      <section className='w-full pb-6 sm:pt-6 sm:pb-8 md:pt-14 md:pb-8 lg:pt-8 lg:pb-12'>
        <div className='max-w-6xl mx-auto mb-10 px-4'>
          <h1 className='text-4xl md:text-5xl  font-bold text-center mb-10'>
            Our Rooms
          </h1>

          <p className='text-center text-gray-500 max-w-3xl mx-auto mb-12'>
            Experience luxury and comfort in our carefully curated room
            selections. Each room is designed to provide the perfect blend of
            elegance and functionality.
          </p>
        </div>
        <div className='bg-white my-8 py-20'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'>
            {/* Card 1 */}

            <div className='bg-[#faf7f2] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition'>
              <Link href='/rooms/standard-single-room'>
                <img
                  src='/rooms/standard-single.webp'
                  className='w-full h-[220px] object-cover'
                />
              </Link>

              <div className='p-6'>
                <Link href='/rooms/standard-single-room'>
                  {' '}
                  <h3 className='text-2xl  font-bold mb-2'>Standard Single</h3>
                </Link>
                <p className='text-sm text-gold-600 font-bold mb-3'>
                  <strong>Tariff: ₹1999 + Taxes</strong>
                </p>

                <p className='text-gray-600 text-sm leading-relaxed'>
                  Comfortable room with warm decor suitable for solo travelers
                  who seek simplicity and convenience
                </p>
                <div className='mt-4 flex items-center justify-between w-full'>
                  {/* Read More - LEFT */}
                  <Link
                    href='/rooms/standard-single-room'
                    className='inline-flex text-[#b3862f] items-center gap-2 hover:text-[#9C8468] transition'
                  >
                    Read More <span>→</span>
                  </Link>

                  {/* Book Now - RIGHT */}
                  <a
                    href='tel:+914562274233'
                    className='px-4 pt-3 pb-2 rounded-full bg-[#c46016] text-[#FFFFFF] text-sm font-medium hover:bg-[#6f3610] transition'
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2 */}

            <div className='bg-[#faf7f2] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition'>
              <Link href='/rooms/standard-double-room'>
                <img
                  src='/rooms/standard-double-room.webp'
                  className='w-full h-[220px] object-cover'
                />
              </Link>

              <div className='p-6'>
                <Link href='/rooms/standard-double-room'>
                  <h3 className='text-2xl  font-bold mb-2'>Standard Double</h3>
                </Link>
                <p className='text-sm text-gold-600 font-bold mb-3'>
                  <strong>Tariff: ₹2599 + Taxes</strong>
                </p>
                <p className='text-gray-600 text-sm leading-relaxed'>
                  Spacious room offering comfort, privacy and modern amenities,
                  perfect for couples and guests.
                </p>
                <div className='mt-4 flex items-center justify-between w-full'>
                  {/* Read More - LEFT */}
                  <Link
                    href='/rooms/standard-double-room'
                    className='inline-flex text-[#b3862f] items-center gap-2 hover:text-[#9C8468] transition'
                  >
                    Read More <span>→</span>
                  </Link>

                  {/* Book Now - RIGHT */}
                  <a
                    href='tel:+914562274233'
                    className='px-4 pt-3 pb-2 rounded-full bg-[#c46016] text-[#FFFFFF] text-sm font-medium hover:bg-[#6f3610] transition'
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3 */}

            <div className='bg-[#faf7f2] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition'>
              <Link href='/rooms/deluxe-room'>
                <img
                  src='/rooms/deluxe-room.webp'
                  className='w-full h-[220px] object-cover'
                />
              </Link>

              <div className='p-6'>
                <Link href='/rooms/deluxe-room'>
                  <h3 className='text-2xl  font-bold mb-2'>Deluxe Room</h3>
                </Link>
                <p className='text-sm text-gold-600 font-bold mb-3'>
                  <strong>Tariff: ₹2999 + Taxes</strong>
                </p>
                <p className='text-gray-600 text-sm leading-relaxed'>
                  Enhanced space, elegant interiors and premium comforts for
                  relaxation, perfect for 1 - 3 guests.
                </p>
                <div className='mt-4 flex items-center justify-between w-full'>
                  {/* Read More - LEFT */}
                  <Link
                    href='/rooms/deluxe-room'
                    className='inline-flex text-[#b3862f] items-center gap-2 hover:text-[#9C8468] transition'
                  >
                    Read More <span>→</span>
                  </Link>

                  {/* Book Now - RIGHT */}
                  <a
                    href='tel:+914562274233'
                    className='px-4 pt-3 pb-2 rounded-full bg-[#c46016] text-[#FFFFFF] text-sm font-medium hover:bg-[#6f3610] transition'
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>

            {/* Card 4 */}

            <div className='bg-[#faf7f2] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition'>
              <Link href='/rooms/junior-suite-room'>
                <img
                  src='/rooms/junior-suite-room.webp'
                  className='w-full h-[220px] object-cover'
                />
              </Link>

              <div className='p-6'>
                <Link href='/rooms/junior-suite-room'>
                  <h3 className='text-2xl  font-bold mb-2'>
                    Junior Suite Room
                  </h3>
                </Link>

                <p className='text-sm text-gold-600 font-bold mb-3'>
                  <strong>Tariff: ₹3299 + Taxes</strong>
                </p>
                <p className='text-gray-600 text-sm leading-relaxed'>
                  Accommodates up to four guests, ideal for small families or
                  couples seeking luxury and functionality.
                </p>
                <div className='mt-4 flex items-center justify-between w-full'>
                  {/* Read More - LEFT */}
                  <Link
                    href='/rooms/junior-suite-room'
                    className='inline-flex text-[#b3862f] items-center gap-2 hover:text-[#9C8468] transition'
                  >
                    Read More <span>→</span>
                  </Link>

                  {/* Book Now - RIGHT */}
                  <a
                    href='tel:+914562274233'
                    className='px-4 pt-3 pb-2 rounded-full bg-[#c46016] text-[#FFFFFF] text-sm font-medium hover:bg-[#6f3610] transition'
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className='bg-[#faf7f2] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition'>
              <Link href='/rooms/suite-room'>
                <img
                  src='/rooms/suite-room.webp'
                  className='w-full h-[220px] object-cover'
                />
              </Link>

              <div className='p-6'>
                <Link href='/rooms/suite-room'>
                  <h3 className='text-2xl  font-bold mb-2'>Suite Room</h3>
                </Link>
                <p className='text-sm text-gold-600 font-bold mb-3'>
                  <strong>Tariff: ₹3699 + Taxes</strong>
                </p>
                <p className='text-gray-600 text-sm leading-relaxed'>
                  Spacious room with refined decor, premium amenities and
                  exceptional comfort for 1 - 3 guests.
                </p>
                <div className='mt-4 flex items-center justify-between w-full'>
                  {/* Read More - LEFT */}
                  <Link
                    href='/rooms/suite-room'
                    className='inline-flex text-[#b3862f] items-center gap-2 hover:text-[#9C8468] transition'
                  >
                    Read More <span>→</span>
                  </Link>

                  {/* Book Now - RIGHT */}
                  <a
                    href='tel:+914562274233'
                    className='px-4 pt-3 pb-2 rounded-full bg-[#c46016] text-[#FFFFFF] text-sm font-medium hover:bg-[#6f3610] transition'
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

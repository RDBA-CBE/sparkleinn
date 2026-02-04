import Header from '@/components/header';
import Footer from '@/components/footer';

export default function FacilitiesPage() {
  return (
    <main>
      <Header />

      <section className='py-20'>
        <div className='max-w-6xl mx-auto mb-12 px-4'>
          <h1 className='text-4xl md:text-5xl font-serif font-bold text-center mb-10'>
            Facilities
          </h1>

          <p className='text-gray-700 text-center mx-auto leading-relaxed mb-16'>
            Everything You Need. Thoughtfully Delivered. With well-maintained
            spaces, modern amenities and thoughtful services, we cater to the
            needs of business travellers, families and event guests to create a
            seamless stay experience.
          </p>
        </div>

        <div className='bg-white mx-auto px-4 sm:px-6 lg:px-8 py-12'>
          <div className='max-w-6xl mx-auto'>
            {/* Section 1 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Key Features
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  Every feature is curated to make your stay or gathering
                  effortless and enjoyable.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Ample
                    car parking
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Complimentary high-speed Wi-Fi
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Fine
                    dining multi-cuisine restaurant
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Spacious banquet hall
                  </li>
                </ul>
              </div>

              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/hotel-facilities.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/banquet-hall.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>

              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Banquet Hall & Ambience
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  A versatile venue for weddings, conferences and grand events
                  to celebrate, connect and create memories.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Pillar-less spacious hall
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Elegant
                    modern interiors
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Air-conditioned environment
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Flexible seating arrangements
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Ideal
                    for weddings & corporate events
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Wedding & Event Suppor
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  From planning to execution, Sparkle Inn offers dedicated event support to bring your special moments to life.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Bridal room / green room
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Stage and mandap setup
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Floral and theme décor (on request)
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Event planning assistance
                  </li>
                 
                </ul>
              </div>

              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/conference-setup.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>
            </div>

            {/* Section 4 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/restaurant-dining.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>

              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Restaurant
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  Our restaurant blends elegant interiors with a relaxed
                  atmosphere, making it ideal for family dining, business meals
                  and group gatherings.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Ambience & experience
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Elegant and comfortable seating
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Air-conditioned dining area
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Family-friendly atmosphere
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Family-friendly atmosphere
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Ideal
                    for casual dining, business meals and group gatherings
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Cuisines Offered
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  From regional classics to global favourites, our diverse menu
                  features a carefully curated selection of cuisines to satisfy
                  every palate.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Bridal
                    South Indian
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Stage &
                    North Indian
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Chinese
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Continental
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Tandoor
                    & BBQ specialties
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Vegetarian and non-vegetarian delicacies
                  </li>
                </ul>
              </div>

              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/wedding-setup.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>
            </div>

            {/* Section 6 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/restaurant-interior.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>

              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Restaurant & Cuisines
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  Enjoy delicious meals throughout the day with convenient
                  dining hours designed to suit your schedule.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    <strong>Breakfast :</strong> 7:00 AM - 10:30 AM
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    <strong>Lunch :</strong> 12:00 PM - 3:30 PM
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    <strong>Dinner :</strong> 7:00 PM - 11:00 PM
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16'>
              <div className='flex flex-col justify-center'>
                <h2 className='text-2xl md:text-3xl font-serif font-bold mb-4'>
                  Additional Services
                </h2>
                <p className='text-gray-700 leading-relaxed mb-4'>
                  Thoughtful services beyond accommodation and dining.
                </p>
                <ul className='pl-5 text-gray-700 space-y-2'>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Room
                    service
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>
                    Takeaway & delivery
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Banquet
                    & group dining
                  </li>
                  <li>
                    {' '}
                    <span className='text-gold-600 text-xl mr-3'>✓</span>Outdoor
                    catering
                  </li>
                </ul>
              </div>

              <div className='relative w-full aspect-[4/3]'>
                <img
                  src='/hotel-services.jpg'
                  className='absolute inset-0 w-full h-full object-cover rounded-2xl'
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

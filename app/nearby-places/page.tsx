// import Header from '@/components/header';
// import Footer from '@/components/footer';

// export default function AboutPage() {
//   return (
//     <main>
//       <Header />

//       <section className='py-20'>
//         <div className='max-w-6xl mx-auto mb-12 px-4'>
//           <h1 className='text-4xl md:text-5xl  font-bold text-center mb-10'>
//             Aboutss
//           </h1>

//           <p className='text-gray-700 text-center max-w-3xl mx-auto leading-relaxed mb-16'>
//             Sparkle Inn is a trusted business hotel in Sivakasi, that offers a
//             perfect balance of luxury, comfort and affordability. Ideal for
//             business travellers, families and pilgrims, the hotel delivers warm
//             service and contemporary amenities to ensure every stay is smooth,
//             relaxing and memorable.
//           </p>
//         </div>


//         <div className= 'bg-white mx-auto px-4 sm:px-6 lg:px-8 py-20'>
//           <div className='max-w-6xl mx-auto'>

//             {/* Section 1 */}
//             <div className='bg-custom-light p-10 rounded-2xl shadow-lg mb-16'>
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
//               <div className='flex flex-col justify-center'>
//                 <h2 className='text-2xl md:text-3xl  font-bold mb-4'>
//                   Dedicated to warm and reliable hospitality
//                 </h2>
//                 <p className='text-gray-700 leading-relaxed'>
//                   At Sparkle Inn, guest comfort is our priority. With a strong
//                   focus on cleanliness, safety and attentive service, we create
//                   a welcoming environment where guests can unwind and feel well
//                   cared for. Our courteous staff and intuitive services ensure a
//                   hassle-free experience from check-in to check-out.
//                 </p>
//               </div>

//               <div className='relative w-full aspect-[4/3]'>
//                 <img
//                   src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
//                   className='absolute inset-0 w-full h-full object-cover rounded-2xl'
//                 />
//               </div>
//             </div>
//             </div>
            

//             {/* Section 2 */}
//             <div className='bg-custom-light p-10 rounded-2xl shadow-lg mb-16'>
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
//               <div className='relative w-full aspect-[4/3]'>
//                 <img
//                   src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
//                   className='absolute inset-0 w-full h-full object-cover rounded-2xl'
//                 />
//               </div>

//               <div className='flex flex-col justify-center'>
//                 <h2 className='text-2xl md:text-3xl  font-bold mb-4'>
//                   A convenient stay in the heart of Sivakasi
//                 </h2>
//                 <p className='text-gray-700 leading-relaxed'>
//                   Located just 100 meters from Sivakasi Bus Stop, 2 km from
//                   Sivakasi Railway Station and 52 km from Madurai Airport,
//                   Sparkle Inn offers excellent connectivity for both business
//                   and leisure travellers. Its strategic location also places
//                   guests close to key spiritual landmarks and popular picnic
//                   spots, making it an ideal base for exploration and
//                   professional commitments alike.
//                 </p>
//               </div>
//             </div>
//             </div>
            

//             {/* Section 3 */}
//             <div className='bg-custom-light p-10 rounded-2xl shadow-lg mb-16'>
//               <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16'>
//               <div className='flex flex-col justify-center'>
//                 <h2 className='text-2xl md:text-3xl  font-bold mb-4'>
//                   Comfort meets functionality
//                 </h2>
//                 <p className='text-gray-700 leading-relaxed'>
//                   Designed with modern sensibilities and practical layouts,
//                   Sparkle Inn features thoughtfully curated spaces that balance
//                   style and comfort. Whether you are visiting Sivakasi for work,
//                   leisure or spiritual travel, Sparkle Inn promises a stay
//                   defined by reliability, convenience and genuine hospitality.
//                 </p>
//               </div>

//               <div className='relative w-full aspect-[4/3]'>
//                 <img
//                   src='/five-star-hotel-lobby-grand-chandelier-marble-floo.jpg'
//                   className='absolute inset-0 w-full h-full object-cover rounded-2xl'
//                 />
//               </div>
//             </div>
//             </div>
            

//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   );
// }
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AboutPage() {
  return (
    <main>
      <Header />

     <section className="w-full mt-12pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-8 lg:pb-12">
        {/* Page Intro */}
        <div className="max-w-6xl mx-auto px-4 text-center mb-12 md:mb-20">
          <h1 className="text-3xl md:text-5xl  font-bold mb-6 md:mb-10">
            Places to visit near Sivakasi
          </h1>

          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
           Explore the diverse places to visit near Sivakasi, where heritage meets nature. Whether you seek divine temples, peaceful reservoirs, or refreshing waterfalls, the region offers memorable experiences within a comfortable driving distance.
          </p>
        </div>

      <div className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">

    {/* Place 1 */}
    <div className="bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Thiruthangal Nindra Narayana Perumal Temple
          </h2>
          <p className="text-gray-600 mb-3">6.1 Kms from Sivakasi</p>
          <p className="text-gray-700 leading-relaxed mb-4">
            A historic Divya Desam temple dedicated to Lord Vishnu, known for its
            spiritual significance and serene hilltop setting.
          </p>

          <a
            href="https://en.wikipedia.org/wiki/Nindra_Narayana_Perumal_Temple"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium underline"
          >
            More Info →
          </a>
        </div>

        <div className="relative aspect-[4/3] w-full">
          <img
            src="homepage/places/thiruthangal.webp"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            alt="Thiruthangal Temple"
          />
        </div>
      </div>
    </div>

    {/* Place 2 */}
    <div className="bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className="relative aspect-[4/3] w-full md:order-1 order-2">
          <img
            src="homepage/places/vembakottai-dam.webp"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            alt="Vembakottai Dam"
          />
        </div>

        <div className="md:order-2 order-1">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Vembakottai Dam
          </h2>
          <p className="text-gray-600 mb-3">20 Kms from Sivakasi</p>
          <p className="text-gray-700 leading-relaxed mb-4">
            A peaceful reservoir surrounded by greenery, ideal for short trips
            and sunset views.
          </p>

          <a
            href="https://en.wikipedia.org/wiki/Vembakottai_Dam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium underline"
          >
            More Info →
          </a>
        </div>
      </div>
    </div>

    {/* Place 3 */}
    <div className="bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Srivilliputhur Andal Temple
          </h2>
          <p className="text-gray-600 mb-3">22 Kms from Sivakasi</p>
          <p className="text-gray-700 leading-relaxed mb-4">
            One of the most famous temples in Tamil Nadu, known for its towering
            Rajagopuram and Andal legacy.
          </p>

          <a
            href="https://en.wikipedia.org/wiki/Andal_Temple"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium underline"
          >
            More Info →
          </a>
        </div>

        <div className="relative aspect-[4/3] w-full">
          <img
            src="homepage/places/srivilliputhur.webp"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            alt="Srivilliputhur Andal Temple"
          />
        </div>
      </div>
    </div>

    {/* Place 4 */}
    <div className="bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className="relative aspect-[4/3] w-full md:order-1 order-2">
          <img
            src="homepage/places/shenbaga-thoppu.webp"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            alt="Shenbaga Thoppu Sanctuary"
          />
        </div>

        <div className="md:order-2 order-1">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Shenbaga Thoppu Grizzled Squirrel Sanctuary
          </h2>
          <p className="text-gray-600 mb-3">22.5 Kms from Sivakasi</p>
          <p className="text-gray-700 leading-relaxed mb-4">
            A protected forest area near the Western Ghats, home to rare wildlife
            and scenic trekking routes.
          </p>

          <a
            href="https://en.wikipedia.org/wiki/Shenbagathope"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium underline"
          >
            More Info →
          </a>
        </div>
      </div>
    </div>

    {/* Place 5 */}
<div className="bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Ayyanar Falls
      </h2>
      <p className="text-gray-600 mb-3">35.3 Kms from Sivakasi</p>
      <p className="text-gray-700 leading-relaxed mb-4">
        A refreshing natural waterfall surrounded by lush greenery, ideal for
        nature lovers and short weekend getaways.
      </p>

      <a
        href="https://en.wikipedia.org/wiki/Ayyanar_Falls"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-sm font-medium underline"
      >
        More Info →
      </a>
    </div>

    <div className="relative aspect-[4/3] w-full">
      <img
        src="homepage/places/ayyanar-falls.webp"
        className="absolute inset-0 w-full h-full object-cover rounded-2xl"
        alt="Ayyanar Falls"
      />
    </div>
  </div>
</div>
{/* Place 6 */}
<div className="bg-custom-light p-6 md:p-10 rounded-2xl shadow-lg">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
    <div className="relative aspect-[4/3] w-full md:order-1 order-2">
      <img
        src="homepage/places/kullur-sandhai.webp"
        className="absolute inset-0 w-full h-full object-cover rounded-2xl"
        alt="Kullur Sandhai Reservoir"
      />
    </div>

    <div className="md:order-2 order-1">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Kullur Sandhai Reservoir
      </h2>
      <p className="text-gray-600 mb-3">Approx. 30+ Kms from Sivakasi</p>
      <p className="text-gray-700 leading-relaxed mb-4">
        A calm water body surrounded by rural landscapes, perfect for peaceful
        visits and scenic photography.
      </p>

      <a
        href="https://en.wikipedia.org/wiki/Kullur_Sandhai"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-sm font-medium underline"
      >
        More Info →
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

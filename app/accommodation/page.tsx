import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata = {
  title: "Accommodation - Sparkle Inn",
  description: "Explore our accommodation options and booking information",
}

export default function AccommodationPage() {
  return (
    <main>
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-serif font-bold text-gray-900 text-center mb-12">Accommodation</h1>
        <div className="space-y-12">
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-gold-600">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Room Features & Amenities</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> Premium Bedding
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> Modern En-Suite Bathroom
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> High-Speed WiFi
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> Air Conditioning
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> Smart TV
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> Work Desk
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> Minibar
              </li>
              <li className="flex items-center">
                <span className="text-gold-600 mr-3">✓</span> 24/7 Room Service
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-gold-600">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Booking Information</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We offer flexible booking options to suit your needs. Whether you're planning a short weekend getaway or
              an extended stay, our accommodations are designed to provide comfort and convenience.
            </p>
            <p className="text-gray-700 leading-relaxed">
              For special requests or group bookings, please contact our reservation team at contact@sparkle.com or call
              our front desk for personalized assistance.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

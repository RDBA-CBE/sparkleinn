import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-12 sm:py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
        {/* About */}
        <div>
          <h3 className="font-serif text-lg font-semibold mb-4">About Sparkle Inn</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Sparkle Inn Hotel is dedicated to providing exceptional hospitality and unforgettable experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Rooms", "Amenities", "Facilities", "Contact"].map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-gray-300 hover:text-gold-400 transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-gray-300">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
              <span>123 Luxury Ave, Suite City, ST 12345</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <Phone size={16} />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <Mail size={16} />
              <span>info@sparkleinn.com</span>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-serif text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Instagram, label: "Instagram" },
              { icon: Twitter, label: "Twitter" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="w-10 h-10 rounded-full bg-gold-600 hover:bg-gold-700 transition-colors flex items-center justify-center"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
        <p>&copy; 2025 Sparkle Inn Hotel. All rights reserved.</p>
      </div>
    </footer>
  )
}

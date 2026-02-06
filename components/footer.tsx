import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  FacebookIcon,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full text-white">
      <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[70px]">
        <div className="flex flex-wrap pt-8 pb-6 lg:pt-20">
          {/* About – 34% */}
          <div className="w-full md:w-1/2 lg:w-[42%] mb-10 ">
            <h4 className="text-lg font-semibold mb-4">About Sparkle Inn</h4>
            <p className="text-sm text-gray-600 leading-relaxed pr-8">
              Duis aute hure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, isent in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </div>

          {/* Contact – 21% */}
          <div className="w-full md:w-1/2 lg:w-[22%] mb-10">
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 footer pr-4">
              <li className="flex items-start gap-3 text-sm text-gray-600">
                <MapPin size={16} />
                <span>100, Thirinmetru Street, Satur Road, Sweden</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={16} />
                <span>+91 4562 276233</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={16} />
                <span>sparkleinn35@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links – 15% */}
          <div className="w-full md:w-1/2 lg:w-[16%] mb-10">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 footer">
              {["About Us", "Accommodation", "Features", "Contact Us"].map(
                (link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-gold-600 transition">
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Social – 20% */}
          <div className="w-full md:w-1/2 lg:w-[20%] mb-10 ml-auto">
            <h4 className="text-lg font-semibold mb-4">Get Social</h4>
            <p className="text-sm text-gray-600 mb-4">
              Follow us on social media and keep in touch with Sparkle Inn.
            </p>

            <div className="flex items-center gap-6">
              <Instagram className="w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer" />
              <Twitter className="w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer" />
              <FacebookIcon className="w-6 h-6 text-gray-700 hover:text-gold-600 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        
      </div>
      <div className="bg-black py-3">
          <div className="bg-black mx-auto px-4 sm:px-6 lg:px-[70px] text-center text-sm footer-text-copy">
            <p className="footer-text-copy">
              Copyright 2026 © Sparkle Inn. Concept by{" "}
              <a
                href="https://irepute.in/"
                target="_blank"
                className="text-gray-300 hover:text-white underline"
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

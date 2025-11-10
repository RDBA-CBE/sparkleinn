"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "ROOMS", href: "/rooms" },
  { label: "ABOUT", href: "/about" },
  { label: "ACCOMMODATION", href: "/accommodation" },
]

const navItemsRight = [
  { label: "FACILITIES", href: "/facilities" },
  { label: "CONTACT", href: "/contact" },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gold-200">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Left Navigation */}
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-gray-700 hover:text-gold-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link href="/" className="text-3xl font-serif font-bold text-gold-700 px-8 flex-shrink-0">
          Sparkle Inn
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center gap-6">
          {navItemsRight.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-gray-700 hover:text-gold-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="text-xs text-gray-600 ml-6">contact@sparkle.com</div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 sm:px-6 py-4">
        <Link href="/" className="text-2xl font-serif font-bold text-gold-700 flex-1 text-center">
          Sparkle Inn
        </Link>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 ml-auto flex-shrink-0">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gold-200 px-4 py-4">
          <div className="flex flex-col gap-4">
            {[...navItems, ...navItemsRight].map((item) => (
              <Link key={item.label} href={item.href} className="text-sm font-medium text-gray-700 hover:text-gold-600">
                {item.label}
              </Link>
            ))}
            <p className="text-xs text-gray-600 mt-4">contact@sparkle.com</p>
          </div>
        </div>
      )}
    </header>
  )
}

"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const rooms = [
  {
    id: 1,
    name: "Double Room",
    price: "₹4500",
    area: "200m2",
    persons: "1-3 person",
    image: "/luxury-hotel-double-room.jpg",
    description: "Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.",
  },
  {
    id: 2,
    name: "King Suite Room",
    price: "₹6000",
    area: "70m2",
    persons: "1-2 person",
    image: "/luxury-hotel-king-suite.jpg",
    description: "Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.",
  },
  {
    id: 3,
    name: "Queen Suite Room",
    price: "₹5500",
    area: "150m2",
    persons: "1-3 person",
    image: "/luxury-hotel-queen-suite.jpg",
    description: "Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.",
  },
  {
    id: 4,
    name: "Suite Room",
    price: "₹7000",
    area: "250m2",
    persons: "2-4 person",
    image: "/luxury-hotel-suite-room.jpg",
    description: "Ut et rhoncus odio. Quisque pellentesque nisl leo, eget ultricies nibh ullamcorper ut.",
  },
]

export default function RoomBookingSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section ref={ref} className="w-full bg-cream-50 py-12 sm:py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Left Column - Title */}
          <div
            className={`flex flex-col justify-start transition-all duration-1000 ${
              isVisible ? "animate-in fade-in slide-in-from-left-8" : "opacity-0"
            }`}
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight text-pretty">
              Book your room & enjoy the comfort
            </h2>
          </div>

          {/* Right Column - Description */}
          <div
            className={`flex flex-col justify-start gap-4 transition-all duration-1000 ${
              isVisible ? "animate-in fade-in slide-in-from-right-8" : "opacity-0"
            }`}
          >
            <p className="text-gray-600 leading-relaxed text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuss modinis tempor incididunt ut labore
              et dolore magna aliqua.
            </p>
            <p className="text-gray-600 leading-relaxed text-base">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisl ut aliquip ex ea commodo
              consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
              pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui.
            </p>
          </div>
        </div>

        <div className="flex gap-8 md:gap-12">
          {/* Left Sidebar - Location Map */}
          <div
            className={`hidden md:flex flex-col items-center justify-start flex-shrink-0 w-48 transition-all duration-1000 ${
              isVisible ? "animate-in fade-in slide-in-from-left-8" : "opacity-0"
            }`}
          >
            <div className="w-40 h-40 bg-cream-100 rounded-full flex items-center justify-center relative mb-6">
              {/* Decorative map shape */}
              <svg
                viewBox="0 0 200 240"
                className="w-32 h-40 opacity-80"
                fill="currentColor"
                className="text-cream-200"
              >
                <path d="M50,20 Q80,15 100,20 Q120,15 140,25 L150,60 Q155,90 150,120 Q145,150 130,170 L100,190 L70,170 Q55,150 50,120 Q45,90 50,60 Z" />
              </svg>
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-gray-600 text-sm font-serif">
                Sparkle Inn
              </div>

              {/* Location dot */}
              <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gold-500 rounded-full"></div>
            </div>

            {/* Airplane icon */}
            <svg className="w-8 h-8 text-gold-500 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
          </div>

          {/* Right Content - Room Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {rooms.map((room, index) => (
                <div
                  key={room.id}
                  className={`transition-all duration-500 ${
                    isVisible ? "animate-in fade-in scale-100" : "opacity-0 scale-95"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
                  }}
                >
                  {/* Image Container */}
                  <div className="relative w-full h-64 rounded-lg overflow-hidden mb-4 group">
                    <img
                      src={room.image || "/placeholder.svg"}
                      alt={room.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Price Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded">
                      <p className="text-gray-900 font-serif text-sm">
                        from <span className="font-semibold">{room.price}</span>
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-serif text-2xl text-gray-900 mb-2">{room.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {room.area} / {room.persons}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">{room.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client";

import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import Link from "next/link";

const rooms = [
  {
    id: 1,
    name: "Standard Single",
    price: "1999 + Taxes",
    slug: "standard-single-room",
    area: "",
    persons: "",
    image: "/rooms/standard-single.webp",
    description:
      "Comfortable room with warm decor suitable for solo travelers who seek simplicity and convenience.",
  },
  {
    id: 2,
    name: "Standard Double",
    price: "2599 + Taxes",
    slug: "standard-double-room",
    area: "",
    persons: "",
    image: "/rooms/standard-double-room.webp",
    description:
      "Spacious room offering comfort, privacy and modern amenities, perfect for couples and guests.",
  },
  {
    id: 3,
    name: "Deluxe Room",
    price: "2999 + Taxes",
    slug: "deluxe-room",
    area: "",
    persons: "",
    image: "/rooms/deluxe-room.webp",
    description:
      "Enhanced space, elegant interiors and premium comforts for relaxation, perfect for 1 - 3 guests.",
  },
  {
    id: 4,
    name: "Junior Suite Room",
    price: "3299 + Taxes",
    slug: "junior-suite-room",
    area: "",
    persons: "",
    image: "/rooms/junior-suite-room.webp",
    description:
      "Accommodates up to four guests, ideal for small families or couples seeking luxury and functionality.",
  },
  {
    id: 5,
    name: "Suite Room",
    price: "3699 + Taxes",
    slug: "suite-room",
    area: "",
    persons: "",
    image: "/rooms/suite-room.webp",
    description:
      "Spacious room with refined decor, premium amenities and exceptional comfort for 1 - 3 guests.",
  },
];

export default function RoomBookingSection() {
  const { ref, isVisible } = useIntersectionObserver();
  const getRoomSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

  return (
    <section ref={ref} className="w-full bg-white py-12 sm:py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* TOP HEADING + TEXT */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* LEFT heading / text (auto responsive width) */}
          <div
            className={`flex-1 lg:flex-[0.35] flex justify-center transition-all duration-1000  ${
              isVisible
                ? "animate-in fade-in slide-in-from-left-8"
                : "opacity-0"
            }`}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight text-pretty">
              Experience Ultimate Comfort in the Heart of the City
            </h2>
          </div>

          {/* RIGHT text column */}
          <div
            className={`flex-1 md:flex-[0.65] flex flex-col gap-4 transition-all duration-1000 mb-15 ${
              isVisible
                ? "animate-in fade-in slide-in-from-right-8"
                : "opacity-0"
            }`}
          >
            <p className="text-gray-600 leading-relaxed">
              After arriving in Sivakasi, you can relax in one of our
              well-appointed rooms or suites. Each room features modern
              furnishings, cozy bedding and large windows that fill the space
              with natural light.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Guests can stay connected with complimentary high-speed Wi-Fi,
              catch their favorite shows on the TV or keep refreshments handy in
              the mini refrigerator. Families and business travellers alike can
              enjoy ultimate comfort in the heart of Sivakasi.
            </p>
          </div>
        </div>

        {/* MAIN LAYOUT (MAP + ROOM GRID) */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {" "}
          {/* ⬅ key fix */}
          {/* LEFT MAP */}
          <div
            className={`flex-1 lg:flex-[0.35] flex items-start justify-center
  transition-all duration-1000 
  ${isVisible ? "animate-in fade-in slide-in-from-left-8" : "opacity-0"}
  `}
          >
            {/* MAP IMAGE */}
            <div className="w-64 h-96 md:w-72 md:h-[450px] lg:w-80 lg:h-[520px]">
              <img
                src="/homepage/map.svg"
                alt="Location"
                className="w-full h-full object-contain opacity-70"
              />
            </div>
          </div>
          {/* RIGHT ROOM GRID */}
          <div className="flex-1 lg:flex-[0.65]">
            {" "}
            {/* same proportion, aligned top now */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {rooms.map((room, index) => (
                <div
                  key={room.id}
                  className={`transition-all duration-500 ${
                    isVisible
                      ? "animate-in fade-in scale-100"
                      : "opacity-0 scale-95"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 120}ms` : "0ms",
                  }}
                >
                  {/* IMAGE */}
                  <div className="relative w-full h-64 mb-4 group">
                    <Link
                      href={`/rooms/${getRoomSlug(room.slug)}`}
                      className="block w-full h-full"
                    >
                      <img
                        src={room.image}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </Link>

                    <div className="absolute bottom-4 left-0 bg-[#F7F4EE] px-6 py-2 shadow-sm">
                      <p className="text-[#5A5A5A] text-sm">
                        from{" "}
                        <span className="text-xl text-gray-900">
                          ₹{room.price}
                        </span>
                      </p>
                    </div>
                  </div>
                  <Link href={`/rooms/${getRoomSlug(room.slug)}`}>
                    <h3 className="text-2xl  text-gray-900">{room.name}</h3>
                  </Link>

                  <p className="text-sm text-gray-600 mb-2">
                    {room.area} {room.persons}
                  </p>
                  <p className="text-gray-600 text-sm">{room.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

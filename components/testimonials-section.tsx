"use client";

import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { id } from "date-fns/locale";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Stayed at Sparkle Inn recently and had a wonderful experience. The rooms were spacious and clean, and the staff was very welcoming. Great location close to the bus stand, which made travelling easy. Highly recommended for families and business travellers alike.",
    author: "Rahul Sharma",
    rating: 5,
  },
  {
    id: 2,
    text: "Nice hotel with comfortable rooms and complimentary high-speed Wi-Fi. Check-in was smooth, and the 24-hour room service was really helpful. Would like to see some variety in breakfast, but overall a good stay.",
    author: "Priya Menon",
    rating: 4,
  },
  {
    id: 3,
    text: "Very pleasant stay at Sparkle Inn. The ambience is calm and perfect for relaxing after a long day of travel. The staff were attentive and polite. Close to local attractions and easy to get around from here. Would stay again.",
    author: "Ankit Verma",
    rating: 4,
  },
  {
    id: 4,
    text: "Good hotel for the price. Rooms are modern and comfortable with all basic amenities. Loved the complimentary Wi-Fi and AC. The location near the bus stop made it convenient for us to explore Sivakasi.",
    author: "Sneha Rao",
    rating: 5,
  },
  {
    id: 5,
    text: "Excellent hospitality and very helpful staff. Spacious rooms with cozy beds made our stay memorable. Great choice if you are visiting for business or a short break. Will definitely recommend to friends and family.",
    author: "Vivek Gupta",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isVisible } = useIntersectionObserver();

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section ref={ref} className="w-full bg-white py-12 sm:py-16 md:py-20 px-4">
      {/* Section Header */}
      <h2
        className={` text-gray-900 text-center mb-4 transition-all duration-1000 ${
          isVisible ? "animate-in fade-in slide-in-from-bottom-8" : "opacity-0"
        }`}
      >
        See What Our Guests Say
      </h2>

      <div className="max-w-7xl mx-auto pt-[10px] sm:pt-[10px] md:pt-[20px] text-center relative">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="absolute -left-3 md:left-0  top-1/3 -translate-y-1/2"
        >
          <ChevronLeft
            strokeWidth={0.6}
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-24 lg:h-24 
             text-gray-700 opacity-70 hover:opacity-100 transition cursor-pointer"
          />
        </button>

        {/* Testimonial Content */}
        <div
          className={`max-w-3xl mx-auto ${
            isVisible ? "animate-in fade-in" : "opacity-0"
          }`}
        >
          {/* Title */}
          {/* <h2 className="text-3xl md:text-4xl font-light mb-6 italic">
      "{current.title}"
    </h2> */}

          {/* Quote with SVG Icon */}
          <p className="relative text-gray-600 leading-relaxed max-w-4xl mx-auto text-[18px] px-6">
            <span className="absolute left-1/2 -top-7 -translate-x-1/2 opacity-10 w-20 h-20">
              {/* QUOTE SVG BEHIND TEXT */}
              {/* <svg viewBox="0 0 75.3 63.9" fill="currentColor">
          <path d="M34.8,40.5c0,12.6-10.3,22.9-22.9,22.9H9.1c-1.6,0-2.9-1.3-2.9-2.9v-5.7c0-1.6,1.3-2.9,2.9-2.9h2.9c6.3,0,11.4-5.1,11.4-11.4v-1.4c0-2.4-1.9-4.3-4.3-4.3h-10c-4.7,0-8.6-3.8-8.6-8.6V9.1c0-4.7,3.8-8.6,8.6-8.6h17.1c4.7,0,8.6,3.8,8.6,8.6V40.5z M74.8,40.5c0,12.6-10.3,22.9-22.9,22.9h-2.9c-1.6,0-2.9-1.3-2.9-2.9v-5.7c0-1.6,1.3-2.9,2.9-2.9h2.9c6.3,0,11.4-5.1,11.4-11.4v-1.4c0-2.4-1.9-4.3-4.3-4.3h-10c-4.7,0-8.6-3.8-8.6-8.6V9.1c0-4.7,3.8-8.6,8.6-8.6h17.1c4.7,0,8.6,3.8,8.6,8.6V40.5z"/>
        </svg> */}
            </span>
            {current.text}
          </p>
          <div className="flex justify-center gap-1 mt-6">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                  i < current.rating
                    ? "fill-gold-600 text-gold-600"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Author */}
          <p className="text-gold-600 text-[17px] font-medium mt-6">
            {current.author}
          </p>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="absolute -right-2 sm:-right-3 md:right-0  top-1/3 -translate-y-1/2"
        >
          <ChevronRight
            strokeWidth={0.6}
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-24 lg:h-24 
             text-gray-700 opacity-70 hover:opacity-100 transition cursor-pointer"
          />
        </button>
      </div>
    </section>
  );
}

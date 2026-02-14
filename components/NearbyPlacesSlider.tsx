"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import "./NearbyPlacesSlider.css";

const places = [
  {
    title: "Thiruthangal Nindra Nindra Narayana Perumal Temple",
    distance: "6.1 Kms from Sivakasi",
    image: "/homepage/temple1.png",
  },
  {
    title: "Vembakottai Dam",
    distance: "20 Kms from Sivakasi",
    image: "/homepage/dam.png",
  },
  {
    title: "Srivilliputhur Andal Temple",
    distance: "22 Kms from Sivakasi",
    image: "/homepage/andal.png",
  },
  {
    title: "Shenbaga Thoppu Grizzled Squirrel Sanctuary",
    distance: "22.5 Kms from Sivakasi",
    image: "/homepage/sanctuary.png",
  },
  {
    title: "Ayyanar Falls",
    distance: "35.3 Kms from Sivakasi",
    image: "/homepage/falls.png",
  },
  {
    title: "Kullur Sandhai Reservoir",
    distance: "Approx. 40 Kms from Sivakasi",
    image: "/homepage/reservoir.png",
  },
];

export default function NearbyPlacesSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (dir: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: dir === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

  /* ✅ AUTO SLIDE */
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const interval = setInterval(() => {
      if (
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 10
      ) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: 420, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="nearby-wrapper">
      {/* LEFT TEXT */}
      <div className="nearby-left">
        <span className="label">Nearby Places</span>
        <h2>
          Explore Around Sivakasi
        </h2>
        <p>
          Discover temples, dams, waterfalls, and wildlife destinations within a
          short drive from Sivakasi.
        </p>

       <Link href="/nearby-places" className="explore-link">
  <button className="explore-btn">
    Explore <br /> All Places →
  </button>
</Link>
      </div>

      {/* SLIDER */}
      <div className="slider-area">
        <button className="arrow left" onClick={() => scrollSlider("left")}>
          ‹
        </button>

        <div className="slider" ref={sliderRef}>
          {places.map((place, i) => (
            <div className="card" key={i}>
              <img src={place.image} alt={place.title} />
              <div className="overlay">
                <h3>{place.title}</h3>
                <span>{place.distance}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={() => scrollSlider("right")}>
          ›
        </button>
      </div>
    </section>
  );
}

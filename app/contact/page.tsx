"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    const subject = `Contact from ${formData.name}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
  `;

    window.location.href = `mailto:sparkleinn35@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("success");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main>
      <Header />

      <section className="w-full mt-12pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-8 lg:pb-12">
        {/* Decorative blur */}
        {/* <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div> */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        </div>
        <div className="relative bg-white">
          {/* Heading */}

          <div className=" grid grid-cols-1 py-20 mx-auto px-4 max-w-7xl lg:grid-cols-2 gap-16 items-stretch">
            {/* LEFT INFO */}
            <div className="relative bg-[#faf9f5]/80 backdrop-blur rounded-2xl p-10 shadow-xl border border-gray-100">
              <div className="absolute left-0 top-10 bottom-10 w-1 bg-gold-600 rounded-full"></div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                We’d love to hear from you.
              </h3>

              <p className="text-gray-700 leading-relaxed mb-8">
                At Sparkle Inn, we focus on delivering a smooth, comfortable and
                memorable experience. For directions, reservations or special
                requests, simply get in touch, we’re here to ensure your stay is
                comfortable, convenient and unforgettable
              </p>

              <div className="space-y-6">
                <div>
                  <h5 className="text-2xl font-bold text-gray-900 mb-2">
                    Email
                  </h5>
                  <a
                    href="mailto:sparkleinn35@gmail.com"
                    className="text-gray-700 text-[21px] !font-[300] leading-relaxed mb-8 hover:text-gold-600 transition"
                  >
                    sparkleinn35@gmail.com
                  </a>
                </div>

                <div>
                  <h5 className="text-2xl font-bold text-gray-900 mb-2">
                    Phone
                  </h5>
                  <a
                    href="tel:+914562274233"
                    className="text-gray-700 text-[21px] !font-[300] leading-relaxed mb-8 hover:text-gold-600 transition"
                  >
                    04562 274 233
                  </a>
                </div>

                <div>
                  <h5 className="text-2xl font-bold text-gray-900 mb-2">
                    Address
                  </h5>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=100+Sattur+Rd+near+Bus+Stand+Kaliappa+Nagar+Sivakasi+Tamil+Nadu+626123"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 !font-[300] leading-relaxed mb-8 text-[21px] hover:text-gold-600 transition"
                  >
                    100, Sattur Rd, near Bus Stand, Kaliappa Nagar, Sivakasi,
                    Tamil Nadu 626123
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-custom-light rounded-2xl p-10 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Send us a message
              </h3>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-600"
                  />
                  <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 transition-all">
                    Name
                  </label>
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" "
                    className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-600"
                  />
                  <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 transition-all">
                    Email
                  </label>
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=" "
                    rows={4}
                    className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-600"
                  />
                  <label className="absolute left-4 top-2 text-xs text-gray-500 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 transition-all">
                    Message
                  </label>
                </div>

                {status === "success" && (
                  <p className="text-green-600 text-sm">
                    Email app opened successfully!
                  </p>
                )}

                {status === "error" && (
                  <p className="text-red-600 text-sm">
                    Please fill all fields.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-gold-600 text-white py-3 rounded-lg font-medium hover:bg-gold-700 transition-all shadow-md hover:shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

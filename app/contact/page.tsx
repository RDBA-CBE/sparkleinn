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

      <section className="w-full mt-12pb-6 sm:pt-14 sm:pb-8 md:pt-16 md:pb-10 lg:pt-20 lg:pb-12">
        <div className="max-w-6xl mx-auto mb-10 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-5">
            Contact Us
          </h1>
        </div>

        <div className="bg-white my-8 py-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 pt-4">
            {/* LEFT INFO */}
            <div className="space-y-8">
              <div className="bg-white rounded-lg p-8  shadow-[0_-6px_16px_rgba(0,0,0,0.12),0_6px_16px_rgba(0,0,0,0.12)]">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  We’d love to hear from you.
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  At Sparkle Inn, we focus on delivering a smooth, comfortable
                  and memorable experience. For directions, reservations or
                  special requests, simply get in touch — we’re here to ensure
                  your stay is comfortable, convenient and unforgettable.
                </p>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:sparkleinn35@gmail.com"
                      className="text-gray-700 hover:underline"
                    >
                      sparkleinn35@gmail.com
                    </a>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-1">
                      Phone
                    </h4>
                    <a
                      href="tel:+914562274233"
                      className="text-gray-700 hover:underline"
                    >
                      04562 274 233
                    </a>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-1">
                      Address
                    </h4>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=100+Sattur+Rd+near+Bus+Stand+Kaliappa+Nagar+Sivakasi+Tamil+Nadu+626123"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:underline"
                    >
                      100, Sattur Rd, near Bus Stand, Kaliappa Nagar, Sivakasi,
                      Tamil Nadu 626123
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-white rounded-lg p-8  shadow-[0_-6px_16px_rgba(0,0,0,0.12),0_6px_16px_rgba(0,0,0,0.12)]">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Contact Form
              </h3>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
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
                  className="w-full bg-gold-600 text-white font-medium py-2 rounded-lg hover:bg-gold-700 transition-colors"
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

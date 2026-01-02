"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function HeroSection() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section className="w-full min-h-screen bg-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT */}
        <div data-aos="fade-up">
          <span className="text-blue-600 font-semibold tracking-wide">
            🚀 Premium Web Development Agency
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">
            We Build <span className="text-blue-600">High-Performing</span> Websites That Convert.
          </h1>

          <p className="text-gray-600 text-lg mt-5">
            We create modern, fast, and fully optimized websites that bring real growth.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition"
            >
              Get Free Consultation
            </a>

            <a
              href="/portfolio"
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg transition"
            >
              View Portfolio
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative" data-aos="fade-left">
          <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

          <img
            src="/hero-mockup.png"
            alt="Web Design"
            className="relative w-full rounded-xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}

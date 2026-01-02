"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";

export default function TrustedBySection() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section className="w-full py-20 bg-white border-t" data-aos="fade-up">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-gray-700 text-lg tracking-wide uppercase font-semibold mb-8">
          Trusted by Businesses
        </h2>

        {/* Logo Row */}
        <div className="flex flex-wrap justify-center gap-10 mb-12">
          <div className="opacity-70 hover:opacity-100 transition">
            <Image src="/logos/logo.png" alt="Client Logo 1" width={120} height={60} />
          </div>
          <div className="opacity-70 hover:opacity-100 transition">
            <Image src="/logos/logo.png" alt="Client Logo 2" width={120} height={60} />
          </div>
          <div className="opacity-70 hover:opacity-100 transition">
            <Image src="/logos/logo.png" alt="Client Logo 3" width={120} height={60} />
          </div>
          <div className="opacity-70 hover:opacity-100 transition">
            <Image src="/logos/logo.png" alt="Client Logo 4" width={120} height={60} />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="p-4">
            <h3 className="text-3xl font-bold text-black">3+</h3>
            <p className="text-gray-600 mt-1">Years Experience</p>
          </div>

          <div className="p-4">
            <h3 className="text-3xl font-bold text-black">40+</h3>
            <p className="text-gray-600 mt-1">Websites Delivered</p>
          </div>

          <div className="p-4">
            <h3 className="text-3xl font-bold text-black">98%</h3>
            <p className="text-gray-600 mt-1">Client Satisfaction</p>
          </div>

          <div className="p-4">
            <h3 className="text-3xl font-bold text-black">24/7</h3>
            <p className="text-gray-600 mt-1">Support Available</p>
          </div>
        </div>
      </div>
    </section>
  );
}

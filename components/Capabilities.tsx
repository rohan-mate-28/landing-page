"use client";

import { Code, Palette, Sparkles, PenTool } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Capabilities() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const services = [
    {
      title: "Web Development",
      desc: "High-performing, mobile-friendly websites for businesses.",
      icon: <Code className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "UI/UX Design",
      desc: "Modern, clean, user-friendly designs crafted for conversion.",
      icon: <Palette className="w-8 h-8 text-purple-600" />,
    },
    {
      title: "Branding",
      desc: "Logo, brand identity & visual assets that make you stand out.",
      icon: <PenTool className="w-8 h-8 text-pink-600" />,
    },
    {
      title: "SEO Optimization",
      desc: "Boost your visibility and rank higher on Google search.",
      icon: <Sparkles className="w-8 h-8 text-green-600" />,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What We Do
          </h2>
          <p className="text-gray-600 mt-3 text-lg">
            Powerful digital solutions to grow your business.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="p-6 rounded-2xl shadow-sm border hover:shadow-lg transition cursor-pointer group bg-gray-50"
            >
              <div className="mb-5">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

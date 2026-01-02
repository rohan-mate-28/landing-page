"use client";

import { Rocket, Search, Smartphone, Server, Wallet, Headphones } from "lucide-react";

const features = [
  {
    icon: <Rocket size={28} />,
    title: "Fast Delivery",
    desc: "Quick turnaround without compromising quality.",
  },
  {
    icon: <Search size={28} />,
    title: "SEO-Friendly Websites",
    desc: "Optimized structure to rank better on Google.",
  },
  {
    icon: <Smartphone size={28} />,
    title: "Mobile Responsive",
    desc: "Perfect experience on all devices.",
  },
  {
    icon: <Server size={28} />,
    title: "Hosting Included",
    desc: "Free & premium hosting options with every plan.",
  },
  {
    icon: <Wallet size={28} />,
    title: "Affordable Pricing",
    desc: "Professional websites at budget-friendly prices.",
  },
  {
    icon: <Headphones size={28} />,
    title: "Client Support",
    desc: "Dedicated support even after project delivery.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose <span className="text-indigo-600">Zenvio Web Solutions</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We build fast, secure, and growth-focused websites that help businesses
            stand out online.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-300"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

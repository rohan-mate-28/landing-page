"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Business Owner",
    message:
      "Zenvio Web Solutions delivered our website faster than expected. The design is clean, modern, and SEO-friendly. Highly recommended!",
  },
  {
    name: "Anjali Verma",
    role: "Startup Founder",
    message:
      "Professional team with great communication. They understood our requirements perfectly and delivered a high-quality website.",
  },
  {
    name: "Amit Patil",
    role: "E-commerce Store Owner",
    message:
      "Our website speed and user experience improved a lot after working with Zenvio. Great support and service.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            What Our <span className="text-indigo-600">Clients Say</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Real feedback from businesses we’ve helped grow online.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-700 text-sm mb-6">“{item.message}”</p>

              <div>
                <h4 className="font-semibold text-gray-900">{item.name}</h4>
                <span className="text-xs text-gray-500">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

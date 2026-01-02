"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import emailjs from "emailjs-com";

export default function FeaturedPlans() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const plans = [
    {
      name: "Basic Website",
      price: "₹3,999",
      features: [
        "1-3 Pages",
        "Mobile Friendly",
        "Contact Form",
        "WhatsApp Button",
        "Free Basic Hosting (1 Year)",
        "Fast Delivery",
      ],
    },
    {
      name: "Business Website",
      price: "₹12,999",
      features: [
        "5-7 Pages",
        "Professional UI/UX",
        "WhatsApp Chat",
        "Basic SEO",
        "Image Gallery",
        "Social Media Linking",
        "1 Year Premium Hosting Included",
        "2 Business Emails",
      ],
    },
    {
      name: "Premium Dynamic Website",
      price: "₹19,999",
      features: [
        "Unlimited Pages",
        "Admin Panel / Dashboard",
        "Blog System",
        "Advanced SEO",
        "High-Speed Optimization",
        "Premium UI/UX",
        "1 Year Premium Hosting Included",
        "3 Business Emails",
      ],
    },
  ];

  const [showForm, setShowForm] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_v1jt0vh",
        "template_fez7wss",
        {
          name: formData.name,
          mobile: formData.mobile,
          package: selectedPlan,
        },
        "O4YCnTTt5kUrIiZqW"
      )
      .then(() => {
        setLoading(false);
        setSubmitted(true);
        setFormData({ name: "", mobile: "" });
      })
      .catch(() => {
        setLoading(false);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Featured Website Plans
          </h2>
          <p className="text-gray-600 mt-3 text-lg">
            Choose the perfect plan for your business needs.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition border flex flex-col"
            >
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {plan.name}
                </h3>

                <p className="text-2xl font-bold text-blue-600 mb-5">
                  {plan.price}
                </p>

                <ul className="text-gray-600 mb-6 space-y-2 list-disc list-inside">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex}>{feature}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setSelectedPlan(plan.name);
                  setShowForm(true);
                  setSubmitted(false);
                }}
                className="mt-auto w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            {!submitted ? (
              <>
                <h3 className="text-xl font-semibold mb-4">
                  Get Started with {selectedPlan}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full border rounded-lg px-4 py-2"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />

                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    required
                    className="w-full border rounded-lg px-4 py-2"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value })
                    }
                  />

                  <input
                    type="text"
                    value={selectedPlan}
                    disabled
                    className="w-full border rounded-lg px-4 py-2 bg-gray-100"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-10">
                <h3 className="text-2xl font-bold text-green-600 mb-3">
                  Thank You!
                </h3>
                <p className="text-gray-700 text-lg">
                  Thanks for choosing <strong>Zenvio Web Solutions</strong>.
                </p>
                <p className="text-gray-600 mt-2">
                  We will contact you shortly.
                </p>

                <button
                  onClick={() => setShowForm(false)}
                  className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

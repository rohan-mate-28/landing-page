"use client";

import { useState } from "react";
import emailjs from "emailjs-com";

const packages = [
  {
    name: "Basic Website",
    price: "₹3,999",
    features: [
      "1–3 Pages",
      "Mobile Friendly",
      "Contact Form",
      "WhatsApp Button",
      "1 Year Free Hosting",
    ],
  },
  {
    name: "Starter Website",
    price: "₹6,999",
    popular: true,
    features: [
      "3–4 Pages",
      "Mobile Responsive",
      "Basic SEO",
      "WhatsApp Chat",
      "1 Business Email",
      "1 Year Hosting Included",
    ],
  },
  {
    name: "Business Website",
    price: "₹12,999",
    features: [
      "5–7 Pages",
      "Professional UI/UX",
      "Image Gallery",
      "Social Media Links",
      "Basic SEO",
      "2 Business Emails",
      "Premium Hosting (1 Year)",
    ],
  },
  {
    name: "Premium Dynamic",
    price: "₹19,999",
    features: [
      "Unlimited Pages",
      "Admin Dashboard",
      "Blog System",
      "Advanced SEO",
      "High-Speed Optimization",
      "3 Business Emails",
      "Premium Hosting (1 Year)",
    ],
  },
];

export default function WebsitePackages() {
  const [showForm, setShowForm] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const isValidPhone = (phone: string) => /^[0-9]{10}$/.test(phone);
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidPhone(formData.phone)) {
      alert("Phone number must be 10 digits");
      return;
    }

    if (!isValidEmail(formData.email)) {
      alert("Please enter a valid email");
      return;
    }

    setLoading(true);

    emailjs
      .send(
         "service_v1jt0vh",
        "template_fez7wss",
        {
          name: formData.name,
          mobile: formData.phone,
          email: formData.email,
          package: selectedPackage,
        },
        "O4YCnTTt5kUrIiZqW"
      )
      .then(() => {
        setLoading(false);
        setSubmitted(true);
        setFormData({ name: "", phone: "", email: "" });
      })
      .catch(() => {
        setLoading(false);
        alert("Something went wrong. Try again.");
      });
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Website Development Packages
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-8 flex flex-col ${
                pkg.popular ? "border-indigo-600 shadow-xl" : ""
              }`}
            >
              {pkg.popular && (
                <span className="mb-3 w-fit text-sm bg-indigo-600 text-white px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="flex-grow">
                <h3 className="text-2xl font-semibold">{pkg.name}</h3>
                <p className="text-3xl font-bold my-4">{pkg.price}</p>

                <ul className="space-y-3 text-gray-600">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx}>✔ {feature}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setSelectedPackage(pkg.name);
                  setShowForm(true);
                  setSubmitted(false);
                }}
                className="mt-auto w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-500"
            >
              ✕
            </button>

            {!submitted ? (
              <>
                <h3 className="text-xl font-semibold mb-4">
                  Get Started with {selectedPackage}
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
                    placeholder="Phone Number"
                    required
                    maxLength={10}
                    className="w-full border rounded-lg px-4 py-2"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value.replace(/\D/g, ""),
                      })
                    }
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full border rounded-lg px-4 py-2"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />

                  <input
                    type="text"
                    value={selectedPackage}
                    disabled
                    className="w-full border rounded-lg px-4 py-2 bg-gray-100"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700"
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
                <p className="text-gray-700">
                  Thanks for choosing <strong>Zenvio Web Solutions</strong>.
                </p>
                <p className="text-gray-600 mt-2">
                  We will contact you soon.
                </p>
                <button
                  onClick={() => setShowForm(false)}
                  className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg"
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

"use client";

import { useState } from "react";
import emailjs from "emailjs-com";

const combos = [
  {
    name: "Starter Combo",
    price: "₹7,999",
    features: [
      "Basic Website (1–3 Pages)",
      "Google Business Profile Setup",
      "Logo Design",
      "Social Media Setup",
    ],
  },
  {
    name: "Business Growth Combo",
    price: "₹14,999",
    features: [
      "Starter Website (3–4 Pages)",
      "Full Google Business Optimization",
      "Brand Kit",
      "Monthly Social Media Management",
    ],
  },
  {
    name: "Premium Brand Combo",
    price: "₹24,999",
    features: [
      "Business Website (5–7 Pages) or Premium Dynamic Website",
      "Full Branding Kit",
      "Advanced SEO",
      "Social Media Management + 10 Posts",
    ],
  },
];

export default function ComboPackages() {
  const [showForm, setShowForm] = useState(false);
  const [selectedCombo, setSelectedCombo] = useState("");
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
          package: selectedCombo,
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
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Combo Packages
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {combos.map((combo, index) => (
            <div
              key={index}
              className="border rounded-2xl p-8 bg-gray-50 flex flex-col hover:shadow-lg transition"
            >
              {/* CONTENT */}
              <div className="flex-grow">
                <h3 className="text-2xl font-semibold mb-3">
                  {combo.name}
                </h3>

                <p className="text-indigo-600 font-bold text-2xl mb-6">
                  {combo.price}
                </p>

                <ul className="space-y-2 text-gray-700 text-sm">
                  {combo.features.map((feature, i) => (
                    <li key={i}>✔ {feature}</li>
                  ))}
                </ul>
              </div>

              {/* BUTTON – SAME POSITION */}
              <button
                onClick={() => {
                  setSelectedCombo(combo.name);
                  setShowForm(true);
                  setSubmitted(false);
                }}
                className="mt-auto w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                Choose Package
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
                  Get Started with {selectedCombo}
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
                    value={selectedCombo}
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

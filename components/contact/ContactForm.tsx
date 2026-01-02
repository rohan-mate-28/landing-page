"use client";

import { useState } from "react";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    message: "",
  });

  // ✅ Email Validation
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ✅ Phone Validation (10 digits only)
  const isValidPhone = (phone: string) =>
    /^[0-9]{10}$/.test(phone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isValidEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isValidPhone(formData.phone)) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        "service_v1jt0vh",
        "template_fez7wss",
        {
          name: formData.name,
          email: formData.email,
          mobile: formData.phone,
          business: formData.business,
          message: formData.message,
        },
        "O4YCnTTt5kUrIiZqW"
      )
      .then(() => {
        setLoading(false);
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          business: "",
          message: "",
        });
      })
      .catch(() => {
        setLoading(false);
        setError("Something went wrong. Please try again.");
      });
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white shadow-lg rounded-3xl p-10">

          {!submitted ? (
            <>
              <h2 className="text-3xl font-bold mb-6">
                Send Us a Message
              </h2>

              {error && (
                <p className="mb-4 text-red-600 font-medium">
                  {error}
                </p>
              )}

              <form
                onSubmit={handleSubmit}
                className="grid md:grid-cols-2 gap-6"
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="border rounded-xl px-4 py-3"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="border rounded-xl px-4 py-3"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  maxLength={10}
                  className="border rounded-xl px-4 py-3"
                  value={formData.phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setFormData({ ...formData, phone: value });
                  }}
                />

                <input
                  type="text"
                  placeholder="Business Name"
                  className="border rounded-xl px-4 py-3"
                  value={formData.business}
                  onChange={(e) =>
                    setFormData({ ...formData, business: e.target.value })
                  }
                />

                <textarea
                  placeholder="Tell us about your project"
                  rows={5}
                  className="md:col-span-2 border rounded-xl px-4 py-3"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="md:col-span-2 bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
                >
                  {loading ? "Sending..." : "Submit Request"}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-14">
              <h3 className="text-3xl font-bold text-green-600 mb-4">
                Thank You!
              </h3>
              <p className="text-gray-700 text-lg">
                Thanks for contacting <strong>Zenvio Web Solutions</strong>.
              </p>
              <p className="text-gray-600 mt-2">
                Our team will contact you shortly.
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

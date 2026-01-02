"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "Are there any hidden charges?",
    answer: "No. All pricing is transparent. Hosting is included in website packages, and all add-ons are clearly listed.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Yes! You can upgrade to a higher plan anytime and we’ll assist in migrating your website and services.",
  },
  {
    question: "Do you offer custom quotes?",
    answer: "Absolutely. For large projects or special requirements, we provide custom quotes tailored to your needs.",
  },
  {
    question: "What is the payment process?",
    answer: "We accept online payments, UPI, and bank transfers. Full details are shared after choosing your plan.",
  },
  {
    question: "Do you provide support after purchase?",
    answer: "Yes, post-purchase support and guidance are included. Maintenance plans are also available for long-term support.",
  },
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Frequently Asked <span className="text-indigo-600">Questions</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Answers to common questions about our pricing and packages.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-sm text-gray-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

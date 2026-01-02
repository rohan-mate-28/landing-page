import { CheckCircle } from "lucide-react";

const includes = [
  "Custom website design tailored to your business",
  "Mobile responsive & cross-browser compatibility",
  "SEO-friendly structure & fast loading speed",
  "Secure hosting & domain setup assistance",
  "WhatsApp integration & contact forms",
  "Basic security & performance optimization",
  "Post-launch support & guidance",
];

export default function WhatsIncluded() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              What’s Included in Our Services
            </h2>
            <p className="text-gray-600 mb-8">
              We provide complete digital solutions, not just a website. Every
              project includes everything you need to launch and grow online.
            </p>

            <ul className="space-y-4">
              {includes.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-indigo-600 mt-1" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div className="bg-white rounded-3xl p-10 shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Why Clients Choose Zenvio Web Solutions
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              Transparent pricing, fast delivery, and ongoing support make us a
              trusted digital partner.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-indigo-50 rounded-xl p-4 text-center">
                <strong className="block text-xl text-indigo-600">100%</strong>
                Client Satisfaction
              </div>
              <div className="bg-indigo-50 rounded-xl p-4 text-center">
                <strong className="block text-xl text-indigo-600">Fast</strong>
                Delivery
              </div>
              <div className="bg-indigo-50 rounded-xl p-4 text-center">
                <strong className="block text-xl text-indigo-600">SEO</strong>
                Optimized
              </div>
              <div className="bg-indigo-50 rounded-xl p-4 text-center">
                <strong className="block text-xl text-indigo-600">24/7</strong>
                Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

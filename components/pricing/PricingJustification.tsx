import { ShieldCheck, Clock, Settings, Users } from "lucide-react";

const reasons = [
  {
    title: "Fast Delivery",
    description: "We deliver high-quality websites quickly without compromising quality.",
    icon: Clock,
  },
  {
    title: "Secure & Reliable",
    description: "All websites are secure, optimized, and hosted on premium servers.",
    icon: ShieldCheck,
  },
  {
    title: "Custom Solutions",
    description: "Tailored websites and branding solutions to fit your business needs.",
    icon: Settings,
  },
  {
    title: "Expert Support",
    description: "We provide ongoing assistance and guidance after launch.",
    icon: Users,
  },
];

export default function PricingJustification() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Why Our <span className="text-indigo-600">Pricing Makes Sense</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Every plan and package is designed to give you maximum value and ROI.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition"
              >
                <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-xl bg-indigo-100">
                  <Icon className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
                <p className="text-gray-600 text-sm">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

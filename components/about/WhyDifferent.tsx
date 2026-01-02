import { Zap, ShieldCheck, HeartHandshake, Rocket } from "lucide-react";

const points = [
  {
    title: "Business-First Approach",
    desc: "We focus on real business goals, not just visuals.",
    icon: Rocket,
  },
  {
    title: "Fast & Reliable Delivery",
    desc: "Clear timelines, honest communication, no delays.",
    icon: Zap,
  },
  {
    title: "Secure & Scalable",
    desc: "Modern tech stack built for performance and growth.",
    icon: ShieldCheck,
  },
  {
    title: "Client-Centered Support",
    desc: "We guide you even after the website is live.",
    icon: HeartHandshake,
  },
];

export default function WhyDifferent() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Makes Us Different
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {points.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl text-center hover:shadow-lg transition"
              >
                <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center bg-indigo-100 rounded-xl">
                  <Icon className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

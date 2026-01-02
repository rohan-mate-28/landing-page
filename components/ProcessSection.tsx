import {
  Search,
  Layers,
  Palette,
  Code,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const steps = [
  {
    title: "Discovery",
    description: "Understanding your business goals and requirements.",
    icon: Search,
  },
  {
    title: "Planning",
    description: "Creating structure, strategy, and project roadmap.",
    icon: Layers,
  },
  {
    title: "Design",
    description: "Crafting modern UI/UX and visual identity.",
    icon: Palette,
  },
  {
    title: "Development",
    description: "Building fast, scalable, and secure websites.",
    icon: Code,
  },
  {
    title: "Testing",
    description: "Ensuring performance, SEO, and mobile responsiveness.",
    icon: ShieldCheck,
  },
  {
    title: "Launch & Support",
    description: "Going live with continued support and maintenance.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            How We <span className="text-indigo-600">Work</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            A transparent and proven process that ensures quality results.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-indigo-100 mb-6">
                  <Icon className="w-7 h-7 text-indigo-600" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

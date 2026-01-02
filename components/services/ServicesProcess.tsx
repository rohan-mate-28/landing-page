import {
  ClipboardList,
  Layout,
  Code,
  Rocket,
} from "lucide-react";

const steps = [
  {
    title: "Requirement Analysis",
    description: "Understanding your business needs and goals.",
    icon: ClipboardList,
  },
  {
    title: "Design & Planning",
    description: "Creating layout, UI/UX, and structure.",
    icon: Layout,
  },
  {
    title: "Development",
    description: "Building fast, secure, and scalable solutions.",
    icon: Code,
  },
  {
    title: "Launch & Support",
    description: "Website launch with ongoing support.",
    icon: Rocket,
  },
];

export default function ServicesProcess() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Our <span className="text-indigo-600">Process</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            A simple and transparent process to deliver quality results.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-2xl border hover:shadow-md transition"
              >
                <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-xl bg-indigo-100">
                  <Icon className="w-7 h-7 text-indigo-600" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

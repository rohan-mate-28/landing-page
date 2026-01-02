import {
  Code,
  Palette,
  Search,
  ShoppingCart,
} from "lucide-react";

const services = [
  {
    title: "Website Development",
    description:
      "Fast, secure, and scalable websites built using modern technologies like Next.js and MERN stack.",
    points: [
      "Business & Corporate Websites",
      "Custom Dynamic Websites",
      "Admin Panel Integration",
      "Performance Optimization",
    ],
    icon: Code,
  },
  {
    title: "UI / UX Design",
    description:
      "Clean, user-focused designs that improve engagement and conversion rates.",
    points: [
      "Modern UI Layouts",
      "Mobile-First Design",
      "User Journey Optimization",
      "Design Prototypes",
    ],
    icon: Palette,
  },
  {
    title: "SEO Optimization",
    description:
      "On-page SEO and performance optimization to rank your website higher on Google.",
    points: [
      "Technical SEO",
      "Page Speed Optimization",
      "Keyword Optimization",
      "Search Console Setup",
    ],
    icon: Search,
  },
  {
    title: "E-commerce Solutions",
    description:
      "Complete online store solutions with secure payments and easy management.",
    points: [
      "Product Management",
      "Payment Gateway Integration",
      "Order & Inventory System",
      "Admin Dashboard",
    ],
    icon: ShoppingCart,
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Our <span className="text-indigo-600">Services</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            End-to-end digital solutions designed to help your business grow
            online.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="border rounded-2xl p-8 hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-indigo-100">
                    <Icon className="w-7 h-7 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>

                <ul className="space-y-2 text-sm text-gray-700">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-indigo-600">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

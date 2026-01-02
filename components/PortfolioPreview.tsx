import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Business Website",
    category: "Corporate Website",
    image: "/portfolio/project1.png",
  },
  {
    title: "E-commerce Store",
    category: "Online Shop",
    image: "/portfolio/project2.png",
  },
  {
    title: "Startup Landing Page",
    category: "SaaS Website",
    image: "/portfolio/project2.png",
  },
];

export default function PortfolioPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Our <span className="text-indigo-600">Work</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            A glimpse of websites we’ve crafted for businesses and startups.
          </p>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="relative h-56">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <p className="text-sm text-indigo-600">{project.category}</p>
                <h3 className="text-xl font-semibold text-gray-900 mt-1">
                  {project.title}
                </h3>

                <Link
                  href="/portfolio"
                  className="inline-block mt-4 text-indigo-600 font-medium hover:underline"
                >
                  View Case Study →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

const projects = [
  {
    name: "Project One",
    client: "Client A",
    image: "/portfolio/project1.png",
    link: "/portfolio/project-one",
    tech: "Next.js, Tailwind, SEO",
    summary: "Modern website for Client A to boost online presence.",
  },
  {
    name: "Project Two",
    client: "Client B",
    image: "/portfolio/project2.png",
    link: "/portfolio/project-two",
    tech: "React, Node.js, Branding",
    summary: "Complete digital branding & web solution.",
  },
  {
    name: "Project Three",
    client: "Client C",
    image: "/portfolio/project2.png",
    link: "/portfolio/project-three",
    tech: "MERN Stack, SEO, Hosting",
    summary: "High-performance e-commerce platform.",
  },
];

export default function PortfolioGallery() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <div className="relative w-full h-64">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-2xl font-semibold mb-2">{project.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{project.client}</p>
                <p className="text-gray-700 text-sm">{project.summary}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

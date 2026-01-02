const techs = [
  "Next.js",
  "React",
  "Node.js",
  "MongoDB",
  "Tailwind CSS",
  "SEO Optimization",
  "Cloud Hosting",
  "Performance Optimization",
];

export default function TechStack() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-8">
          Technologies We Use
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {techs.map((tech, index) => (
            <span
              key={index}
              className="px-6 py-3 bg-gray-100 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

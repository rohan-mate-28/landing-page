export default function WhoWeAre() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 mb-4">
            Zenvio Web Solutions is a digital agency focused on helping startups,
            small businesses, and growing brands build professional and
            conversion-focused websites.
          </p>
          <p className="text-gray-600">
            We combine design, technology, and strategy to deliver digital
            solutions that actually help businesses grow.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl p-10">
          <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
          <p className="text-gray-600">
            To make high-quality websites and digital services accessible,
            affordable, and impactful for every business.
          </p>
        </div>
      </div>
    </section>
  );
}

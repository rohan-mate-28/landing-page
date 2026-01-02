export default function ServicesHero() {
  return (
    <section className="py-24 bg-gradient-to-br from-indigo-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl font-bold mb-6">
          Professional Web & Digital Services
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-8 text-white/90">
          We help businesses grow online with modern websites, branding, SEO,
          and digital solutions tailored to your goals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Get Free Consultation
          </a>
          <a
            href="/pricing"
            className="border border-white/30 px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition"
          >
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
}

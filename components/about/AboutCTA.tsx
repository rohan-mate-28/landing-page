import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="py-20 bg-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Let’s Build Something Great Together
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-white/90">
          Whether you&apos;re launching a startup or growing your business,
          we’re here to help you succeed online.
        </p>

        <Link
          href="/contact"
          className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}

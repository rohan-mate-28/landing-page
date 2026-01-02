import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl bg-white/10 backdrop-blur-lg p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Build Your Business Website?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Get a modern, fast, and SEO-optimized website that helps your
            business grow online.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Book Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="https://wa.me/919604795870"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              WhatsApp Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

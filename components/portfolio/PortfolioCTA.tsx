import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PortfolioCTA() {
  return (
    <section className="py-20 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl bg-indigo-700 p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Like What You See?
          </h2>

          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Let’s build a powerful website for your business that converts visitors into customers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

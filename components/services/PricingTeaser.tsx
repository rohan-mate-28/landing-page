import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PricingTeaser() {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl bg-white/10 backdrop-blur-lg p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Flexible Pricing for Every Business
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            From basic websites to advanced e-commerce solutions, we offer
            transparent and affordable pricing plans.
          </p>

          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            View Pricing Plans
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

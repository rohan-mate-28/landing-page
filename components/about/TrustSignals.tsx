const signals = [
  "Clear Communication & Transparency",
  "On-Time Delivery",
  "Modern & SEO-Friendly Websites",
  "Post-Launch Support",
  "Affordable & Scalable Solutions",
];

export default function TrustSignals() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-8">
          Why Businesses Trust Us
        </h2>

        <ul className="space-y-4 text-gray-600">
          {signals.map((item, index) => (
            <li key={index}>✔ {item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
